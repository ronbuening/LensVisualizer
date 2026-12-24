/** Public sensor-stack seam; implementations live in the focused engine subdirectories. */
export {
  MIN_SENSOR_STACK_CLEARANCE_MM,
  paraxialPlateShiftMm,
  sensorStackEligibility,
  simulateSensorStack,
} from "./prescription/sensorStack.js";
export type {
  SensorStackRefusal,
  SensorStackRequest,
  SensorStackSimulationResult,
} from "./prescription/sensorStack.js";
