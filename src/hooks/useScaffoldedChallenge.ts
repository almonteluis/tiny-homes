import { useEffect, useRef } from 'react';
import { useScaffoldingStore } from '../stores/scaffoldingStore';
import { useBudgetCalculation } from './useBudgetCalculation';
import {
  ObjectiveType,
  RoomData,
  ObjectiveVerification,
} from '../types/progression';
import { useDesignStore } from '../stores/designStore';

/**
 * Hook for real-time verification of scaffolded challenge objectives
 * Connects to game state to track progress and auto-complete objectives
 */
export const useScaffoldedChallenge = () => {
  const activeSession = useScaffoldingStore((s) => s.activeSession);
  const updateObjective = useScaffoldingStore((s) => s.updateObjective);
  const { totalCost: currentTotalCost } = useBudgetCalculation();
  const rooms = useDesignStore((s) => s.rooms);

  const previousValuesRef = useRef<Record<string, number>>({});

  /**
   * Extract room data from design store rooms
   */
  const extractRoomData = (): RoomData[] => {
    return rooms.map((room) => ({
      id: room.id,
      type: getRoomTypeFromRoom(room),
      area: room.area,
      perimeter: room.perimeter,
    }));
  };

  /**
   * Get room type from room object
   */
  const getRoomTypeFromRoom = (room: { roomType?: string; id: string }): string => {
    if (room.roomType) {
      // Convert roomType to display name
      const typeNames: Record<string, string> = {
        bedroom: 'Bedroom',
        kitchen: 'Kitchen',
        living: 'Living Room',
        bathroom: 'Bathroom',
        dining: 'Dining Room',
        office: 'Office',
        studio: 'Studio',
      };
      return typeNames[room.roomType] || room.roomType;
    }
    return 'Room';
  };

  /**
   * Verify a single objective
   */
  const verifyObjective = (
    objectiveId: string,
    type: ObjectiveType,
    targetValue: number,
    roomTypes?: string[]
  ): ObjectiveVerification => {
    const rooms = extractRoomData();

    switch (type) {
      case 'room-area': {
        // Total floor area from all rooms
        const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
        return {
          objectiveId,
          completed: totalArea >= targetValue,
          currentValue: totalArea,
          message: `${totalArea} / ${targetValue} sq ft`,
        };
      }

      case 'budget-limit': {
        // Check if total cost is under target
        const currentCost = currentTotalCost;
        return {
          objectiveId,
          completed: currentCost <= targetValue,
          currentValue: currentCost,
          message: `$${currentCost} / $${targetValue}`,
        };
      }

      case 'room-count': {
        // Count the number of unique rooms
        const roomCount = rooms.length;
        return {
          objectiveId,
          completed: roomCount >= targetValue,
          currentValue: roomCount,
          message: `${roomCount} / ${targetValue} rooms`,
        };
      }

      case 'efficiency': {
        // Calculate space efficiency (floor area vs total area with walls)
        if (rooms.length === 0) {
          return {
            objectiveId,
            completed: false,
            currentValue: 0,
            message: `0% / ${targetValue}% efficiency`,
          };
        }

        const totalFloorArea = rooms.reduce((sum, room) => sum + room.area, 0);
        const totalPerimeter = rooms.reduce((sum, room) => sum + room.perimeter, 0);

        // Efficiency formula: floor area / (floor area + estimated wall space)
        // A perfect square room has ~80% efficiency
        const wallSpace = totalPerimeter * 0.5; // Estimate wall takes ~0.5 unit per perimeter unit
        const totalSpace = totalFloorArea + wallSpace;
        const efficiency = totalSpace > 0
          ? Math.round((totalFloorArea / totalSpace) * 100)
          : 0;

        return {
          objectiveId,
          completed: efficiency >= targetValue,
          currentValue: efficiency,
          message: `${efficiency}% / ${targetValue}% efficiency`,
        };
      }

      case 'room-types': {
        // Check if required room types exist
        const existingTypes = new Set(
          rooms
            .map((r) => (r as { roomType?: string }).roomType?.toLowerCase())
            .filter((t): t is string => !!t)
        );
        const requiredTypes = roomTypes?.map((t) => t.toLowerCase()) || [];
        const matchedTypes = requiredTypes.filter((t) =>
          existingTypes.has(t) || existingTypes.has(t.replace(' ', ''))
        );

        return {
          objectiveId,
          completed: matchedTypes.length >= targetValue,
          currentValue: matchedTypes.length,
          message: `${matchedTypes.length} / ${targetValue} room types`,
        };
      }

      default:
        return {
          objectiveId,
          completed: false,
          currentValue: 0,
        };
    }
  };

  /**
   * Verify all objectives in the current session
   */
  const verifyAllObjectives = (): ObjectiveVerification[] => {
    if (!activeSession) return [];

    return activeSession.currentObjectives.map((objective) =>
      verifyObjective(objective.id, objective.type, objective.targetValue, objective.roomTypes)
    );
  };

  /**
   * Check if all objectives are completed
   */
  const isChallengeComplete = (): boolean => {
    if (!activeSession) return false;
    return activeSession.currentObjectives.every((obj) => obj.completed);
  };

  /**
   * Get current challenge summary
   */
  const getChallengeSummary = () => {
    if (!activeSession) return null;

    const verifications = verifyAllObjectives();
    const completedCount = verifications.filter((v) => v.completed).length;
    const totalCount = verifications.length;

    return {
      total: totalCount,
      completed: completedCount,
      remaining: totalCount - completedCount,
      percentage: totalCount > 0 ? (completedCount / totalCount) * 100 : 0,
      verifications,
    };
  };

  // Auto-update objectives on state changes
  useEffect(() => {
    if (!activeSession) return;

    const verifications = verifyAllObjectives();

    verifications.forEach((verification) => {
      const previousValue = previousValuesRef.current[verification.objectiveId] ?? -1;
      const currentValue = verification.currentValue;

      // Only update if value changed
      if (currentValue !== previousValue) {
        updateObjective(verification.objectiveId, currentValue);
        previousValuesRef.current[verification.objectiveId] = currentValue;
      }
    });
  }, [activeSession, currentTotalCost, rooms, updateObjective]);

  // Clear previous values when session changes
  useEffect(() => {
    if (!activeSession) {
      previousValuesRef.current = {};
    }
  }, [activeSession]);

  return {
    extractRoomData,
    verifyObjective,
    verifyAllObjectives,
    isChallengeComplete,
    getChallengeSummary,
    hasActiveChallenge: !!activeSession,
  };
};
