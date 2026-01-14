function removeElement(nums, val) {
    let k = 0; 
    
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== val) {
            nums[k] = nums[i];
            k++;
        }
    }
    
    return k;
}

let nums1 = [3,2,2,3];
let k1 = removeElement(nums1, 3);
console.log(k1); 
console.log(nums1.slice(0, k1));

let nums2 = [0,1,2,2,3,0,4,2];
let k2 = removeElement(nums2, 2);
console.log(k2);
console.log(nums2.slice(0, k2));

