import { IPieConfig } from '../models/pie-chart.model';

export const DATA_PIE_CONFIG: IPieConfig = {
  innerRadiusCoef: 0.7,
  hiddenOpacity: 0.3,
  legendItem: {
    symbolSize: 0,
    height: 0,
    fontSize: 2,
    textSeparator: 1,
  },
  transition: 800,
  arcs: {
    stroke: '#fff',
    strokeWidth: 2,
    radius: 1,
    padAngle: 0.01,
  },
  margins: {
    left: 10,
    top: 10,
    right: 10,
    bottom: 10,
  },
};