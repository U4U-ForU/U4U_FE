export interface TradeItemRequestProps {
  itemId: string;
  quantity: number;
}

export interface CreateTradeRequestProps {
  title: string;
  items: TradeItemRequestProps[];
}

export interface TradeItemResponseProps {
  itemId: string;
  name: string;
  imageUrl: string;
  quantity: number;
}

export interface TradeCommentSummaryProps {
  commentId: string;
  authorLoginId: string;
  authorNickname: string;
  items: TradeItemResponseProps[];
  createdAt: string;
}

export interface TradeResponseProps {
  tradeId: string;
  title: string;
  authorLoginId: string;
  authorNickname: string;
  items: TradeItemResponseProps[];
  comments: TradeCommentSummaryProps[];
  createdAt: string;
}

export interface TradeSummaryResponseProps {
  tradeId: string;
  title: string;
  authorLoginId: string;
  authorNickname: string;
  items: TradeItemResponseProps[];
  commentCount: number;
  createdAt: string;
}

export interface DeleteTradeResponseProps {
  tradeId: string;
  deletedAt: string;
}

export interface UpdateTradeTitleRequestProps {
  tradeId: string;
  title: string;
}

export interface CreateTradeCommentRequestProps {
  tradeId: string;
  items: TradeItemRequestProps[];
}

export interface TradeCommentResponseProps {
  commentId: string;
  authorLoginId: string;
  authorNickname: string;
  items: TradeItemResponseProps[];
  createdAt: string;
}

export interface DeleteTradeCommentRequestProps {
  tradeId: string;
  commentId: string;
}

export interface AcceptTradeCommentRequestProps {
  tradeId: string;
  commentId: string;
}

export interface AcceptTradeCommentResponseProps {
  tradeId: string;
  commentId: string;
  completedAt: string;
}
