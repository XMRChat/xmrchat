import { XmrUnit } from '../constants';

export const formatXmrAmount = (xmrValue: number, xmrUnit?: string) => {
  if (xmrUnit === XmrUnit.MXMR) {
    return `${Number((xmrValue * 1000).toPrecision(12))} mXMR`;
  }

  return `${xmrValue} XMR`;
};
