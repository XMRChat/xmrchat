import { XmrUnit } from '../constants';

export const formatXmrAmount = (xmrValue: number, xmrUnit?: string) => {
  if (xmrUnit === XmrUnit.MXMR) {
    return `${xmrValue * 1000} mXMR`;
  }

  return `${xmrValue} XMR`;
};
