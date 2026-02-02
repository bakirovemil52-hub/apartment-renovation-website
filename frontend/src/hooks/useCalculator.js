import { useState, useCallback, useEffect } from 'react';
import { calculateTotalCost, estimateTimeline } from '../services/calculator';

export const useCalculator = (initialParams = {}) => {
  const [params, setParams] = useState({
    area: initialParams.area || 0,
    repairType: initialParams.repairType || 'standard',
    rooms: initialParams.rooms || [],
    additionalServices: initialParams.additionalServices || [],
    materialQuality: initialParams.materialQuality || 'standard',
    urgency: initialParams.urgency || 'standard',
  });

  const [result, setResult] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState(null);

  // Update specific parameter
  const updateParam = useCallback((key, value) => {
    setParams(prev => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  // Update multiple parameters at once
  const updateParams = useCallback((updates) => {
    setParams(prev => ({
      ...prev,
      ...updates,
    }));
  }, []);

  // Add room
  const addRoom = useCallback((room) => {
    setParams(prev => ({
      ...prev,
      rooms: [...prev.rooms, room],
    }));
  }, []);

  // Remove room
  const removeRoom = useCallback((index) => {
    setParams(prev => ({
      ...prev,
      rooms: prev.rooms.filter((_, i) => i !== index),
    }));
  }, []);

  // Update room
  const updateRoom = useCallback((index, updates) => {
    setParams(prev => ({
      ...prev,
      rooms: prev.rooms.map((room, i) => 
        i === index ? { ...room, ...updates } : room
      ),
    }));
  }, []);

  // Toggle additional service
  const toggleService = useCallback((service) => {
    setParams(prev => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(service)
        ? prev.additionalServices.filter(s => s !== service)
        : [...prev.additionalServices, service],
    }));
  }, []);

  // Calculate cost
  const calculate = useCallback(() => {
    setIsCalculating(true);
    setError(null);

    try {
      // Validate inputs
      if (!params.area || params.area <= 0) {
        throw new Error('Пожалуйста, укажите площадь квартиры');
      }

      // Calculate cost
      const costResult = calculateTotalCost(params);
      setResult(costResult);

      // Calculate timeline
      const timelineResult = estimateTimeline(
        params.area,
        params.repairType,
        params.urgency
      );
      setTimeline(timelineResult);

      setIsCalculating(false);
      return { cost: costResult, timeline: timelineResult };
    } catch (err) {
      setError(err.message);
      setIsCalculating(false);
      return null;
    }
  }, [params]);

  // Auto-calculate when params change (with debounce)
  useEffect(() => {
    if (params.area > 0) {
      const timer = setTimeout(() => {
        calculate();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [params, calculate]);

  // Reset calculator
  const reset = useCallback(() => {
    setParams({
      area: 0,
      repairType: 'standard',
      rooms: [],
      additionalServices: [],
      materialQuality: 'standard',
      urgency: 'standard',
    });
    setResult(null);
    setTimeline(null);
    setError(null);
  }, []);

  // Get total area from rooms
  const getTotalAreaFromRooms = useCallback(() => {
    return params.rooms.reduce((sum, room) => sum + (room.area || 0), 0);
  }, [params.rooms]);

  // Sync area with rooms
  const syncAreaWithRooms = useCallback(() => {
    const totalArea = getTotalAreaFromRooms();
    if (totalArea > 0) {
      updateParam('area', totalArea);
    }
  }, [getTotalAreaFromRooms, updateParam]);

  return {
    // State
    params,
    result,
    timeline,
    isCalculating,
    error,

    // Actions
    updateParam,
    updateParams,
    addRoom,
    removeRoom,
    updateRoom,
    toggleService,
    calculate,
    reset,
    getTotalAreaFromRooms,
    syncAreaWithRooms,
  };
};

export default useCalculator;
