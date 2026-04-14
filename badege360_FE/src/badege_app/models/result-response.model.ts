export interface ResultResponse {
    id: number;
    total: number;
    variation: number;
    enter_month: number;
    exit_month: number;
    sold: number;
}

export interface ResultData {
    resultData: ResultDataElement[]
}

export interface ResultDataElement {
    value: number;
    description: string;
    variation?: number; 
}