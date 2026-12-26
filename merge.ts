export function merge(
    collection_1 : number[],
    collection_2 : number[],
    collection_3 : number[]
): number[] {
    const result: number[] = [];

    let i: number = 0;
    let j: number = 0;
    let k: number = collection_3.length - 1;
    while (i < collection_1.length || j < collection_2.length || k >= 0) {
        let mn: number = Infinity;
        let from: number = 0;
        if(i < collection_1.length && collection_1[i] < mn){
            mn = collection_1[i];
            from = 1;
        }
        if(j < collection_2.length && collection_2[j] < mn){
            mn = collection_2[j];
            from = 2;
        }
        if(k >= 0 && collection_3[k] < mn){
            mn = collection_3[k];
            from = 3;
        }
        result.push(mn);
        if(from === 1){
            i++;
        }
        else if(from === 2){
            j++;
        }
        else{
            k--;
        }

    }

    return result;
}