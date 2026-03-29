 export interface balanceData {
    balance : number
}

export interface TransactionProps {
    addTransaction : (transaction : {text : string, amount : number}) => void;
}

export interface Transaction {
    id : number,
    text : string,
    amount : number
}
export interface TransactionListProps {
    transactions : Transaction[],
    deleteTransaction : (id :number) => void;
    
}
export interface BalanceProps {
    transactions : Transaction[]
}
