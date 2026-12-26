import { SeedQuestion } from './types';

// Topics: Arrays, Strings, HashMap, HashSet (12 questions)
export const arraysStringsQuestions: SeedQuestion[] = [
  // ===================== ARRAYS =====================
  {
    title: 'Two Sum',
    slug: 'two-sum',
    topic: 'Arrays',
    pattern: 'Complement Lookup',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/two-sum/',
    problemStatement:
      'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`. You may assume that each input has exactly one solution, and you may not use the same element twice. Return the answer in any order.',
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 2 + 7 == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'nums[1] + nums[2] == 2 + 4 == 6.',
      },
    ],
    bruteForce: {
      approach: 'Check All Pairs',
      explanation:
        'Use two nested loops to check every possible pair `(i, j)` with `j > i`. As soon as `nums[i] + nums[j] == target`, return `{i, j}`.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[i] + nums[j] == target) {
                    return {i, j};
                }
            }
        }
        return {};
    }
};`,
        java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    return new int[]{i, j};
                }
            }
        }
        return new int[]{};
    }
}`,
        python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                if nums[i] + nums[j] == target:
                    return [i, j]
        return []`,
      },
    },
    optimized: {
      approach: 'One-Pass Hash Map',
      explanation:
        'Traverse the array once while storing each visited number and its index in a hash map. For the current value `nums[i]`, compute `need = target - nums[i]`. If `need` is already in the map, you found the pair immediately in O(1) average time.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int need = target - nums[i];
            if (seen.count(need)) {
                return {seen[need], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
        java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                return new int[]{seen.get(need), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
        python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            need = target - num
            if need in seen:
                return [seen[need], i]
            seen[num] = i
        return []`,
      },
    },
  },
  {
    title: 'Maximum Subarray',
    slug: 'maximum-subarray',
    topic: 'Arrays',
    pattern: "Kadane's Algorithm",
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/maximum-subarray/',
    problemStatement:
      'Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.',
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    examples: [
      {
        input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        output: '6',
        explanation: 'The subarray [4, -1, 2, 1] has the largest sum = 6.',
      },
      {
        input: 'nums = [5, 4, -1, 7, 8]',
        output: '23',
        explanation: 'The entire array gives the maximum sum 23.',
      },
    ],
    bruteForce: {
      approach: 'Try Every Subarray',
      explanation:
        'Fix every starting index `i`, then extend the ending index `j` from `i` to `n-1` while keeping a running sum. Track the global maximum sum seen.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int best = INT_MIN;
        for (int i = 0; i < nums.size(); i++) {
            int sum = 0;
            for (int j = i; j < nums.size(); j++) {
                sum += nums[j];
                best = max(best, sum);
            }
        }
        return best;
    }
};`,
        java: `class Solution {
    public int maxSubArray(int[] nums) {
        int best = Integer.MIN_VALUE;
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = i; j < nums.length; j++) {
                sum += nums[j];
                best = Math.max(best, sum);
            }
        }
        return best;
    }
}`,
        python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        best = float('-inf')
        for i in range(len(nums)):
            total = 0
            for j in range(i, len(nums)):
                total += nums[j]
                best = max(best, total)
        return best`,
      },
    },
    optimized: {
      approach: "Kadane's Algorithm",
      explanation:
        'At each index, either start a new subarray at `nums[i]` or extend the previous subarray (`curr + nums[i]`). Keep `best = max(best, curr)`. If extending hurts the sum, resetting to `nums[i]` is always optimal.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int curr = nums[0], best = nums[0];
        for (int i = 1; i < nums.size(); i++) {
            curr = max(nums[i], curr + nums[i]);
            best = max(best, curr);
        }
        return best;
    }
};`,
        java: `class Solution {
    public int maxSubArray(int[] nums) {
        int curr = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curr = Math.max(nums[i], curr + nums[i]);
            best = Math.max(best, curr);
        }
        return best;
    }
}`,
        python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        curr = best = nums[0]
        for num in nums[1:]:
            curr = max(num, curr + num)
            best = max(best, curr)
        return best`,
      },
    },
  },
  {
    title: 'Product of Array Except Self',
    slug: 'product-of-array-except-self',
    topic: 'Arrays',
    pattern: 'Prefix & Suffix Product',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/product-of-array-except-self/',
    problemStatement:
      'Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. You must write an algorithm that runs in O(n) time without using the division operation.',
    constraints: [
      '2 <= nums.length <= 10^5',
      '-30 <= nums[i] <= 30',
      'The product of any prefix or suffix fits in a 32-bit integer.',
    ],
    examples: [
      {
        input: 'nums = [1, 2, 3, 4]',
        output: '[24, 12, 8, 6]',
        explanation: 'For index 0: 2*3*4 = 24; index 1: 1*3*4 = 12; index 2: 1*2*4 = 8; index 3: 1*2*3 = 6.',
      },
      {
        input: 'nums = [-1, 1, 0, -3, 3]',
        output: '[0, 0, 9, 0, 0]',
        explanation: 'Only index 2 excludes the 0, giving (-1)*1*(-3)*3 = 9.',
      },
    ],
    bruteForce: {
      approach: 'Nested Product Loop',
      explanation:
        'For each index `i`, loop through the entire array and multiply every element where `j != i`. Simple, requires no division, but repeats work.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> ans(n, 1);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i != j) ans[i] *= nums[j];
            }
        }
        return ans;
    }
};`,
        java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        for (int i = 0; i < n; i++) {
            int prod = 1;
            for (int j = 0; j < n; j++) {
                if (i != j) prod *= nums[j];
            }
            ans[i] = prod;
        }
        return ans;
    }
}`,
        python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        ans = [1] * n
        for i in range(n):
            for j in range(n):
                if i != j:
                    ans[i] *= nums[j]
        return ans`,
      },
    },
    optimized: {
      approach: 'Prefix & Suffix Pass in Output Array',
      explanation:
        'First pass stores the product of all elements strictly to the left of `i` in `ans[i]`. Second pass traverses right-to-left carrying a running `suffix` product and multiplies it into `ans[i]`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra space',
      code: {
        cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> ans(n, 1);
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            ans[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
};`,
        java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            ans[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
}`,
        python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        ans = [1] * n
        prefix = 1
        for i in range(n):
            ans[i] = prefix
            prefix *= nums[i]
        suffix = 1
        for i in range(n - 1, -1, -1):
            ans[i] *= suffix
            suffix *= nums[i]
        return ans`,
      },
    },
  },

  // ===================== STRINGS =====================
  {
    title: 'Valid Anagram',
    slug: 'valid-anagram',
    topic: 'Strings',
    pattern: 'Frequency Counting',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/valid-anagram/',
    problemStatement:
      'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An anagram uses the exact same characters with the exact same frequencies.',
    constraints: [
      '1 <= s.length, t.length <= 5 * 10^4',
      's and t consist of lowercase English letters.',
    ],
    examples: [
      {
        input: 's = "anagram", t = "nagaram"',
        output: 'true',
        explanation: 'Both strings have identical counts of a, g, m, n, r.',
      },
      {
        input: 's = "rat", t = "car"',
        output: 'false',
        explanation: '"t" is missing from "car" and "c" is missing from "rat".',
      },
    ],
    bruteForce: {
      approach: 'Sort and Compare',
      explanation:
        'If lengths differ, return false. Otherwise sort both strings alphabetically and check if they are equal.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) or O(n)',
      code: {
        cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());
        return s == t;
    }
};`,
        java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        char[] a = s.toCharArray();
        char[] b = t.toCharArray();
        Arrays.sort(a);
        Arrays.sort(b);
        return Arrays.equals(a, b);
    }
}`,
        python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        return len(s) == len(t) and sorted(s) == sorted(t)`,
      },
    },
    optimized: {
      approach: 'Fixed-Size Frequency Array',
      explanation:
        'Since strings only contain 26 lowercase English letters, use an integer array of size 26. Increment count for each char in `s` and decrement for each char in `t`. Finally confirm every count is 0.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        int freq[26] = {0};
        for (int i = 0; i < s.size(); i++) {
            freq[s[i] - 'a']++;
            freq[t[i] - 'a']--;
        }
        for (int c : freq) {
            if (c != 0) return false;
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int c : freq) {
            if (c != 0) return false;
        }
        return true;
    }
}`,
        python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        freq = [0] * 26
        for a, b in zip(s, t):
            freq[ord(a) - ord('a')] += 1
            freq[ord(b) - ord('a')] -= 1
        return all(c == 0 for c in freq)`,
      },
    },
  },
  {
    title: 'Longest Palindromic Substring',
    slug: 'longest-palindromic-substring',
    topic: 'Strings',
    pattern: 'Expand Around Center',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
    problemStatement:
      'Given a string `s`, return the longest palindromic substring in `s`.',
    constraints: ['1 <= s.length <= 1000', 's consists of only digits and English letters.'],
    examples: [
      {
        input: 's = "babad"',
        output: '"bab"',
        explanation: '"aba" is also a valid answer.',
      },
      {
        input: 's = "cbbd"',
        output: '"bb"',
        explanation: 'The longest palindrome inside "cbbd" is "bb".',
      },
    ],
    bruteForce: {
      approach: 'Check All Substrings',
      explanation:
        'Generate every substring `(i, j)` and check if it is a palindrome using two pointers. Keep track of the longest one found.',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
    bool isPal(const string& s, int l, int r) {
        while (l < r) {
            if (s[l++] != s[r--]) return false;
        }
        return true;
    }
public:
    string longestPalindrome(string s) {
        int start = 0, bestLen = 1;
        for (int i = 0; i < s.size(); i++) {
            for (int j = i + bestLen; j < s.size(); j++) {
                if (isPal(s, i, j) && (j - i + 1 > bestLen)) {
                    start = i;
                    bestLen = j - i + 1;
                }
            }
        }
        return s.substr(start, bestLen);
    }
};`,
        java: `class Solution {
    private boolean isPal(String s, int l, int r) {
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }
    public String longestPalindrome(String s) {
        int start = 0, bestLen = 1;
        for (int i = 0; i < s.length(); i++) {
            for (int j = i + bestLen; j < s.length(); j++) {
                if (isPal(s, i, j) && (j - i + 1 > bestLen)) {
                    start = i;
                    bestLen = j - i + 1;
                }
            }
        }
        return s.substring(start, start + bestLen);
    }
}`,
        python: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        start, best = 0, 1
        n = len(s)
        for i in range(n):
            for j in range(i + best, n):
                sub = s[i:j + 1]
                if sub == sub[::-1]:
                    start, best = i, j - i + 1
        return s[start:start + best]`,
      },
    },
    optimized: {
      approach: 'Expand Around Center',
      explanation:
        'Every palindrome mirrors around either a single character (odd length) or a pair of adjacent characters (even length). For each index `i`, expand outward from `(i, i)` and `(i, i+1)` and record the longest range.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
    pair<int, int> expand(const string& s, int l, int r) {
        while (l >= 0 && r < s.size() && s[l] == s[r]) {
            l--; r++;
        }
        return {l + 1, r - l - 1};
    }
public:
    string longestPalindrome(string s) {
        int start = 0, bestLen = 1;
        for (int i = 0; i < s.size(); i++) {
            auto odd = expand(s, i, i);
            auto even = expand(s, i, i + 1);
            if (odd.second > bestLen) { start = odd.first; bestLen = odd.second; }
            if (even.second > bestLen) { start = even.first; bestLen = even.second; }
        }
        return s.substr(start, bestLen);
    }
};`,
        java: `class Solution {
    private int expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
            l--; r++;
        }
        return r - l - 1;
    }
    public String longestPalindrome(String s) {
        int start = 0, bestLen = 1;
        for (int i = 0; i < s.length(); i++) {
            int len = Math.max(expand(s, i, i), expand(s, i, i + 1));
            if (len > bestLen) {
                bestLen = len;
                start = i - (len - 1) / 2;
            }
        }
        return s.substring(start, start + bestLen);
    }
}`,
        python: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        def expand(l: int, r: int) -> tuple[int, int]:
            while l >= 0 and r < len(s) and s[l] == s[r]:
                l -= 1
                r += 1
            return l + 1, r - l - 1

        start, best = 0, 1
        for i in range(len(s)):
            for l, length in (expand(i, i), expand(i, i + 1)):
                if length > best:
                    start, best = l, length
        return s[start:start + best]`,
      },
    },
  },
  {
    title: 'Reverse Words in a String',
    slug: 'reverse-words-in-a-string',
    topic: 'Strings',
    pattern: 'Tokenizing & Two-Pass Reversal',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/reverse-words-in-a-string/',
    problemStatement:
      'Given an input string `s`, reverse the order of the words. A word is defined as a sequence of non-space characters. Return a string of the words in reverse order concatenated by a single space with no leading or trailing spaces.',
    constraints: ['1 <= s.length <= 10^4', 's contains English letters, digits, and spaces.'],
    examples: [
      {
        input: 's = "  hello   world  "',
        output: '"world hello"',
        explanation: 'Remove extra spaces and reverse word order.',
      },
      {
        input: 's = "the sky is blue"',
        output: '"blue is sky the"',
        explanation: 'Words reversed with single spaces between them.',
      },
    ],
    bruteForce: {
      approach: 'Split into List and Reverse',
      explanation:
        'Extract all non-empty words into a list/vector, reverse the list, and join the words with a single space.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    string reverseWords(string s) {
        stringstream ss(s);
        string word;
        vector<string> words;
        while (ss >> word) words.push_back(word);
        reverse(words.begin(), words.end());
        string res;
        for (int i = 0; i < words.size(); i++) {
            if (i > 0) res += ' ';
            res += words[i];
        }
        return res;
    }
};`,
        java: `class Solution {
    public String reverseWords(String s) {
        String[] words = s.trim().split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(words[i]);
        }
        return sb.toString();
    }
}`,
        python: `class Solution:
    def reverseWords(self, s: str) -> str:
        return " ".join(reversed(s.split()))`,
      },
    },
    optimized: {
      approach: 'In-Place Reverse Whole String, Then Each Word',
      explanation:
        'Compact extra spaces, reverse the entire character sequence once, then reverse each individual word boundary to restore correct spelling inside each word. Achieves O(1) extra space in mutable-string languages like C++.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra space (C++)',
      code: {
        cpp: `class Solution {
public:
    string reverseWords(string s) {
        reverse(s.begin(), s.end());
        int n = s.size(), write = 0, i = 0;
        while (i < n) {
            while (i < n && s[i] == ' ') i++;
            if (i >= n) break;
            if (write > 0) s[write++] = ' ';
            int start = write;
            while (i < n && s[i] != ' ') s[write++] = s[i++];
            reverse(s.begin() + start, s.begin() + write);
        }
        s.resize(write);
        return s;
    }
};`,
        java: `class Solution {
    public String reverseWords(String s) {
        int i = s.length() - 1;
        StringBuilder sb = new StringBuilder();
        while (i >= 0) {
            while (i >= 0 && s.charAt(i) == ' ') i--;
            if (i < 0) break;
            int end = i;
            while (i >= 0 && s.charAt(i) != ' ') i--;
            if (sb.length() > 0) sb.append(' ');
            sb.append(s, i + 1, end + 1);
        }
        return sb.toString();
    }
}`,
        python: `class Solution:
    def reverseWords(self, s: str) -> str:
        res = []
        i = len(s) - 1
        while i >= 0:
            while i >= 0 and s[i] == ' ':
                i -= 1
            if i < 0:
                break
            end = i
            while i >= 0 and s[i] != ' ':
                i -= 1
            res.append(s[i + 1:end + 1])
        return " ".join(res)`,
      },
    },
  },

  // ===================== HASHMAP =====================
  {
    title: 'Group Anagrams',
    slug: 'group-anagrams',
    topic: 'HashMap',
    pattern: 'Signature Key Grouping',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/group-anagrams/',
    problemStatement:
      'Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.',
    constraints: [
      '1 <= strs.length <= 10^4',
      '0 <= strs[i].length <= 100',
      'strs[i] consists of lowercase English letters.',
    ],
    examples: [
      {
        input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
        output: '[["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]',
        explanation: 'Words sharing the exact same characters are grouped together.',
      },
      {
        input: 'strs = [""]',
        output: '[[""]]',
        explanation: 'A single empty string forms one group.',
      },
    ],
    bruteForce: {
      approach: 'Sort Each String as Key',
      explanation:
        'For every word, sort its characters alphabetically to create a canonical key, then append the word to the bucket for that key in a hash map.',
      timeComplexity: 'O(n * k log k)',
      spaceComplexity: 'O(n * k)',
      code: {
        cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (const string& s : strs) {
            string key = s;
            sort(key.begin(), key.end());
            groups[key].push_back(s);
        }
        vector<vector<string>> res;
        for (auto& [k, v] : groups) res.push_back(move(v));
        return res;
    }
};`,
        java: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(groups.values());
    }
}`,
        python: `from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = defaultdict(list)
        for s in strs:
            groups["".join(sorted(s))].append(s)
        return list(groups.values())`,
      },
    },
    optimized: {
      approach: 'Character Frequency Signature Key',
      explanation:
        'Avoid sorting each string by building a 26-letter frequency signature key (e.g., counts separated by `#`). Computing the signature takes O(k) time instead of O(k log k).',
      timeComplexity: 'O(n * k)',
      spaceComplexity: 'O(n * k)',
      code: {
        cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (const string& s : strs) {
            int cnt[26] = {0};
            for (char c : s) cnt[c - 'a']++;
            string key;
            for (int x : cnt) key += to_string(x) + '#';
            groups[key].push_back(s);
        }
        vector<vector<string>> res;
        for (auto& [k, v] : groups) res.push_back(move(v));
        return res;
    }
};`,
        java: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String s : strs) {
            int[] cnt = new int[26];
            for (char c : s.toCharArray()) cnt[c - 'a']++;
            StringBuilder sb = new StringBuilder();
            for (int x : cnt) sb.append(x).append('#');
            groups.computeIfAbsent(sb.toString(), k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(groups.values());
    }
}`,
        python: `from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = defaultdict(list)
        for s in strs:
            cnt = [0] * 26
            for ch in s:
                cnt[ord(ch) - ord('a')] += 1
            groups[tuple(cnt)].append(s)
        return list(groups.values())`,
      },
    },
  },
  {
    title: 'Subarray Sum Equals K',
    slug: 'subarray-sum-equals-k',
    topic: 'HashMap',
    pattern: 'Prefix Sum + HashMap',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
    problemStatement:
      'Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`. Elements can be negative, zero, or positive.',
    constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000', '-10^7 <= k <= 10^7'],
    examples: [
      {
        input: 'nums = [1, 1, 1], k = 2',
        output: '2',
        explanation: 'Subarrays [1, 1] (indices 0..1 and 1..2) sum to 2.',
      },
      {
        input: 'nums = [1, 2, 3], k = 3',
        output: '2',
        explanation: 'Subarrays [1, 2] and [3] both sum to 3.',
      },
    ],
    bruteForce: {
      approach: 'Check Every Subarray Sum',
      explanation:
        'Try every start index `i` and end index `j >= i`, accumulating the sum. Increment the counter whenever `sum == k`.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        int count = 0;
        for (int i = 0; i < nums.size(); i++) {
            int sum = 0;
            for (int j = i; j < nums.size(); j++) {
                sum += nums[j];
                if (sum == k) count++;
            }
        }
        return count;
    }
};`,
        java: `class Solution {
    public int subarraySum(int[] nums, int k) {
        int count = 0;
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = i; j < nums.length; j++) {
                sum += nums[j];
                if (sum == k) count++;
            }
        }
        return count;
    }
}`,
        python: `class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        count = 0
        for i in range(len(nums)):
            total = 0
            for j in range(i, len(nums)):
                total += nums[j]
                if total == k:
                    count += 1
        return count`,
      },
    },
    optimized: {
      approach: 'Prefix Sum Frequency Map',
      explanation:
        'Maintain a running prefix sum `curr`. If `curr - k` appeared `f` times before, then there are `f` subarrays ending here with sum `k`. Initialize `freq[0] = 1` to count subarrays starting from index 0.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> freq;
        freq[0] = 1;
        int curr = 0, count = 0;
        for (int num : nums) {
            curr += num;
            if (freq.count(curr - k)) count += freq[curr - k];
            freq[curr]++;
        }
        return count;
    }
};`,
        java: `class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int curr = 0, count = 0;
        for (int num : nums) {
            curr += num;
            count += freq.getOrDefault(curr - k, 0);
            freq.put(curr, freq.getOrDefault(curr, 0) + 1);
        }
        return count;
    }
}`,
        python: `class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        freq = {0: 1}
        curr = count = 0
        for num in nums:
            curr += num
            count += freq.get(curr - k, 0)
            freq[curr] = freq.get(curr, 0) + 1
        return count`,
      },
    },
  },
  {
    title: 'First Non-Repeating Character',
    slug: 'first-non-repeating-character',
    topic: 'HashMap',
    pattern: 'Two-Pass Frequency Map',
    difficulty: 'Easy',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/non-repeating-character-1587115620/1',
    problemStatement:
      'Given a string `s` consisting of lowercase Latin letters, return the first non-repeating character in `s`. If there is no such character, return `"$"`.',
    constraints: ['1 <= s.length <= 10^5', 's consists of lowercase English letters.'],
    examples: [
      {
        input: 's = "geeksforgeeks"',
        output: '"f"',
        explanation: 'Characters g, e, k, s repeat; f appears once first.',
      },
      {
        input: 's = "aabbccc"',
        output: '"$"',
        explanation: 'Every character repeats.',
      },
    ],
    bruteForce: {
      approach: 'Count Occurrences for Every Position',
      explanation:
        'For each index `i`, scan the entire string to count how many times `s[i]` appears. Return the first character with count 1.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    char nonRepeatingChar(string s) {
        for (int i = 0; i < s.size(); i++) {
            int count = 0;
            for (char c : s) {
                if (c == s[i]) count++;
            }
            if (count == 1) return s[i];
        }
        return '$';
    }
};`,
        java: `class Solution {
    public char nonRepeatingChar(String s) {
        for (int i = 0; i < s.length(); i++) {
            int count = 0;
            for (int j = 0; j < s.length(); j++) {
                if (s.charAt(j) == s.charAt(i)) count++;
            }
            if (count == 1) return s.charAt(i);
        }
        return '$';
    }
}`,
        python: `class Solution:
    def nonRepeatingChar(self, s: str) -> str:
        for ch in s:
            if s.count(ch) == 1:
                return ch
        return '$'`,
      },
    },
    optimized: {
      approach: 'Two-Pass Frequency Map',
      explanation:
        'First pass counts each character frequency using a hash map / array of size 26. Second pass iterates `s` in original order and returns the first char whose count is 1.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    char nonRepeatingChar(string s) {
        int freq[26] = {0};
        for (char c : s) freq[c - 'a']++;
        for (char c : s) {
            if (freq[c - 'a'] == 1) return c;
        }
        return '$';
    }
};`,
        java: `class Solution {
    public char nonRepeatingChar(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;
        for (char c : s.toCharArray()) {
            if (freq[c - 'a'] == 1) return c;
        }
        return '$';
    }
}`,
        python: `from collections import Counter

class Solution:
    def nonRepeatingChar(self, s: str) -> str:
        freq = Counter(s)
        for ch in s:
            if freq[ch] == 1:
                return ch
        return '$'`,
      },
    },
  },

  // ===================== HASHSET =====================
  {
    title: 'Contains Duplicate',
    slug: 'contains-duplicate',
    topic: 'HashSet',
    pattern: 'Duplicate Detection',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/contains-duplicate/',
    problemStatement:
      'Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.',
    constraints: ['1 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        input: 'nums = [1, 2, 3, 1]',
        output: 'true',
        explanation: 'The element 1 occurs at indices 0 and 3.',
      },
      {
        input: 'nums = [1, 2, 3, 4]',
        output: 'false',
        explanation: 'All elements are distinct.',
      },
    ],
    bruteForce: {
      approach: 'Compare All Pairs (or Sort)',
      explanation:
        'Use nested loops to compare each pair `(i, j)` and return true if `nums[i] == nums[j]`. (Sorting takes O(n log n) as a middle step.)',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        for (int i = 0; i < nums.size(); i++) {
            for (int j = i + 1; j < nums.size(); j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
};`,
        java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
}`,
        python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                if nums[i] == nums[j]:
                    return True
        return False`,
      },
    },
    optimized: {
      approach: 'HashSet Membership Check',
      explanation:
        'Insert each element into a HashSet as you iterate. If the element already exists in the set, return `true` immediately.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;
        for (int x : nums) {
            if (seen.count(x)) return true;
            seen.insert(x);
        }
        return false;
    }
};`,
        java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (!seen.add(x)) return true;
        }
        return false;
    }
}`,
        python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        seen = set()
        for x in nums:
            if x in seen:
                return True
            seen.add(x)
        return False`,
      },
    },
  },
  {
    title: 'Longest Consecutive Sequence',
    slug: 'longest-consecutive-sequence',
    topic: 'HashSet',
    pattern: 'Sequence Start Filtering',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
    problemStatement:
      'Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.',
    constraints: ['0 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        input: 'nums = [100, 4, 200, 1, 3, 2]',
        output: '4',
        explanation: 'The longest consecutive sequence is [1, 2, 3, 4], length 4.',
      },
      {
        input: 'nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]',
        output: '9',
        explanation: 'The sequence [0..8] has length 9.',
      },
    ],
    bruteForce: {
      approach: 'Sort and Count Streaks',
      explanation:
        'Sort the array first, then walk through ignoring duplicates and incrementing the current streak whenever `nums[i] == nums[i-1] + 1`.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) or O(n)',
      code: {
        cpp: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        if (nums.empty()) return 0;
        sort(nums.begin(), nums.end());
        int best = 1, curr = 1;
        for (int i = 1; i < nums.size(); i++) {
            if (nums[i] == nums[i - 1]) continue;
            if (nums[i] == nums[i - 1] + 1) curr++;
            else curr = 1;
            best = max(best, curr);
        }
        return best;
    }
};`,
        java: `class Solution {
    public int longestConsecutive(int[] nums) {
        if (nums.length == 0) return 0;
        Arrays.sort(nums);
        int best = 1, curr = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] == nums[i - 1]) continue;
            if (nums[i] == nums[i - 1] + 1) curr++;
            else curr = 1;
            best = Math.max(best, curr);
        }
        return best;
    }
}`,
        python: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        if not nums:
            return 0
        nums.sort()
        best = curr = 1
        for i in range(1, len(nums)):
            if nums[i] == nums[i - 1]:
                continue
            curr = curr + 1 if nums[i] == nums[i - 1] + 1 else 1
            best = max(best, curr)
        return best`,
      },
    },
    optimized: {
      approach: 'HashSet Sequence Starts Only',
      explanation:
        'Put all numbers in a HashSet. Only start counting upward from `x` if `x - 1` is NOT in the set—meaning `x` is the true start of a sequence. Every number is visited at most twice.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> s(nums.begin(), nums.end());
        int best = 0;
        for (int x : s) {
            if (!s.count(x - 1)) {
                int len = 1;
                while (s.count(x + len)) len++;
                best = max(best, len);
            }
        }
        return best;
    }
};`,
        java: `class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int best = 0;
        for (int x : set) {
            if (!set.contains(x - 1)) {
                int len = 1;
                while (set.contains(x + len)) len++;
                best = Math.max(best, len);
            }
        }
        return best;
    }
}`,
        python: `class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        num_set = set(nums)
        best = 0
        for x in num_set:
            if x - 1 not in num_set:
                length = 1
                while x + length in num_set:
                    length += 1
                best = max(best, length)
        return best`,
      },
    },
  },
  {
    title: 'Intersection of Two Arrays',
    slug: 'intersection-of-two-arrays',
    topic: 'HashSet',
    pattern: 'Set Membership',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    problemStatement:
      'Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must be unique and you may return the result in any order.',
    constraints: ['1 <= nums1.length, nums2.length <= 1000', '0 <= nums1[i], nums2[i] <= 1000'],
    examples: [
      {
        input: 'nums1 = [1, 2, 2, 1], nums2 = [2, 2]',
        output: '[2]',
        explanation: 'Only unique common element is 2.',
      },
      {
        input: 'nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]',
        output: '[9, 4]',
        explanation: 'Both 4 and 9 appear in both arrays.',
      },
    ],
    bruteForce: {
      approach: 'Nested Search + Deduplicate',
      explanation:
        'For each element in `nums1`, scan `nums2` to see if it exists. If found and not already in the result list, append it.',
      timeComplexity: 'O(n * m)',
      spaceComplexity: 'O(min(n, m))',
      code: {
        cpp: `class Solution {
public:
    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
        vector<int> res;
        for (int a : nums1) {
            if (find(nums2.begin(), nums2.end(), a) != nums2.end() &&
                find(res.begin(), res.end(), a) == res.end()) {
                res.push_back(a);
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[] intersection(int[] nums1, int[] nums2) {
        List<Integer> res = new ArrayList<>();
        for (int a : nums1) {
            for (int b : nums2) {
                if (a == b && !res.contains(a)) {
                    res.add(a);
                    break;
                }
            }
        }
        return res.stream().mapToInt(i -> i).toArray();
    }
}`,
        python: `class Solution:
    def intersection(self, nums1: list[int], nums2: list[int]) -> list[int]:
        res = []
        for a in nums1:
            if a in nums2 and a not in res:
                res.append(a)
        return res`,
      },
    },
    optimized: {
      approach: 'HashSet Lookup',
      explanation:
        'Insert all elements of `nums1` into a HashSet. Iterate through `nums2`; whenever an element exists in the set, add it to the result and erase it from the set so duplicates are never added.',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    vector<int> intersection(vector<int>& nums1, vector<int>& nums2) {
        unordered_set<int> set1(nums1.begin(), nums1.end());
        vector<int> res;
        for (int x : nums2) {
            if (set1.erase(x)) res.push_back(x);
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[] intersection(int[] nums1, int[] nums2) {
        Set<Integer> set1 = new HashSet<>();
        for (int x : nums1) set1.add(x);
        Set<Integer> res = new HashSet<>();
        for (int x : nums2) {
            if (set1.contains(x)) res.add(x);
        }
        return res.stream().mapToInt(i -> i).toArray();
    }
}`,
        python: `class Solution:
    def intersection(self, nums1: list[int], nums2: list[int]) -> list[int]:
        return list(set(nums1) & set(nums2))`,
      },
    },
  },
];
