export interface IPieDataElement {
  id: string | number;
  label: string;
  value: number;
}

export interface IPieData {
  title: string;
  data: IPieDataElement[];
}

export interface IPieConfig {
  innerRadiusCoef: number;
  hiddenOpacity: number;
  legendItem: {
    symbolSize: number;
    height: number;
    fontSize: number;
    textSeparator: number;
  };
  transition: number;
  arcs: {
    stroke: string;
    strokeWidth: number;
    radius: number;
    padAngle: number;
  };
  margins: IChartMargin;
}

export interface IChartMargin {
  left: number;
  top: number;
  right: number;
  bottom: number;
}