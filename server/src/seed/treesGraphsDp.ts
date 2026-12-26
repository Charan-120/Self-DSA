import { SeedQuestion } from './types';

// Topics: Trees, Graphs, Greedy, Dynamic Programming (12 questions)
export const treesGraphsDpQuestions: SeedQuestion[] = [
  // ===================== TREES =====================
  {
    title: 'Maximum Depth of Binary Tree',
    slug: 'maximum-depth-of-binary-tree',
    topic: 'Trees',
    pattern: 'DFS Postorder / BFS Level Count',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    problemStatement:
      'Given the `root` of a binary tree, return its maximum depth—the number of nodes along the longest path from the root node down to the farthest leaf node.',
    constraints: ['0 <= number of nodes <= 10^4', '-100 <= Node.val <= 100'],
    examples: [
      {
        input: 'root = [3, 9, 20, null, null, 15, 7]',
        output: '3',
        explanation: 'Longest path is 3 -> 20 -> 15 (or 7), length 3.',
      },
    ],
    bruteForce: {
      approach: 'Level-Order BFS Counting Levels',
      explanation:
        'Traverse the tree level by level using a queue. Increment depth once per level processed.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(w) max width',
      code: {
        cpp: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        queue<TreeNode*> q;
        q.push(root);
        int depth = 0;
        while (!q.empty()) {
            int sz = q.size();
            depth++;
            while (sz--) {
                TreeNode* node = q.front(); q.pop();
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
        }
        return depth;
    }
};`,
        java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int depth = 0;
        while (!q.isEmpty()) {
            int sz = q.size();
            depth++;
            while (sz-- > 0) {
                TreeNode node = q.poll();
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
        }
        return depth;
    }
}`,
        python: `from collections import deque

class Solution:
    def maxDepth(self, root) -> int:
        if not root:
            return 0
        q = deque([root])
        depth = 0
        while q:
            depth += 1
            for _ in range(len(q)):
                node = q.popleft()
                if node.left:
                    q.append(node.left)
                if node.right:
                    q.append(node.right)
        return depth`,
      },
    },
    optimized: {
      approach: 'Clean Recursive DFS',
      explanation:
        'The depth of any node is `1 + max(depth(left), depth(right))`, with null nodes having depth `0`. Clean, idiomatic, and optimal.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) tree height',
      code: {
        cpp: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        return 1 + max(maxDepth(root->left), maxDepth(root->right));
    }
};`,
        java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
        python: `class Solution:
    def maxDepth(self, root) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))`,
      },
    },
  },
  {
    title: 'Invert Binary Tree',
    slug: 'invert-binary-tree',
    topic: 'Trees',
    pattern: 'DFS Preorder Swap',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/invert-binary-tree/',
    problemStatement:
      'Given the `root` of a binary tree, invert the tree (mirror it left-to-right), and return its root.',
    constraints: ['0 <= number of nodes <= 100', '-100 <= Node.val <= 100'],
    examples: [
      {
        input: 'root = [4, 2, 7, 1, 3, 6, 9]',
        output: '[4, 7, 2, 9, 6, 3, 1]',
        explanation: 'Every node swaps its left and right children.',
      },
    ],
    bruteForce: {
      approach: 'Iterative Queue BFS Swap',
      explanation:
        'Visit every node via a queue, swap its left and right pointers, then enqueue any non-null children.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(w) max width',
      code: {
        cpp: `class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            TreeNode* node = q.front(); q.pop();
            swap(node->left, node->right);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        return root;
    }
};`,
        java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            TreeNode node = q.poll();
            TreeNode tmp = node.left;
            node.left = node.right;
            node.right = tmp;
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        return root;
    }
}`,
        python: `from collections import deque

class Solution:
    def invertTree(self, root):
        if not root:
            return None
        q = deque([root])
        while q:
            node = q.popleft()
            node.left, node.right = node.right, node.left
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        return root`,
      },
    },
    optimized: {
      approach: 'Recursive DFS Mirror',
      explanation:
        'Swap `left` and `right` children at the current node, then recursively invert both subtrees. Uses O(h) stack space for balanced trees.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) tree height',
      code: {
        cpp: `class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        swap(root->left, root->right);
        invertTree(root->left);
        invertTree(root->right);
        return root;
    }
};`,
        java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode tmp = root.left;
        root.left = invertTree(root.right);
        root.right = invertTree(tmp);
        return root;
    }
}`,
        python: `class Solution:
    def invertTree(self, root):
        if not root:
            return None
        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
        return root`,
      },
    },
  },
  {
    title: 'Binary Tree Level Order Traversal',
    slug: 'binary-tree-level-order-traversal',
    topic: 'Trees',
    pattern: 'BFS Level Grouping',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    problemStatement:
      'Given the `root` of a binary tree, return the level order traversal of its nodes’ values (from left to right, level by level).',
    constraints: ['0 <= number of nodes <= 2000', '-1000 <= Node.val <= 1000'],
    examples: [
      {
        input: 'root = [3, 9, 20, null, null, 15, 7]',
        output: '[[3], [9, 20], [15, 7]]',
        explanation: 'Nodes grouped by their depth from the root.',
      },
    ],
    bruteForce: {
      approach: 'DFS Passing Level Index',
      explanation:
        'Recursively traverse the tree carrying `depth`. If `res.size() == depth`, append a new level list, then push `node->val` into `res[depth]`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
    void dfs(TreeNode* node, int depth, vector<vector<int>>& res) {
        if (!node) return;
        if (depth == res.size()) res.push_back({});
        res[depth].push_back(node->val);
        dfs(node->left, depth + 1, res);
        dfs(node->right, depth + 1, res);
    }
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> res;
        dfs(root, 0, res);
        return res;
    }
};`,
        java: `class Solution {
    private void dfs(TreeNode node, int depth, List<List<Integer>> res) {
        if (node == null) return;
        if (depth == res.size()) res.add(new ArrayList<>());
        res.get(depth).add(node.val);
        dfs(node.left, depth + 1, res);
        dfs(node.right, depth + 1, res);
    }
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        dfs(root, 0, res);
        return res;
    }
}`,
        python: `class Solution:
    def levelOrder(self, root) -> list[list[int]]:
        res = []
        def dfs(node, depth):
            if not node:
                return
            if depth == len(res):
                res.append([])
            res[depth].append(node.val)
            dfs(node.left, depth + 1)
            dfs(node.right, depth + 1)
        dfs(root, 0)
        return res`,
      },
    },
    optimized: {
      approach: 'Iterative Queue BFS',
      explanation:
        'Snapshot the queue length at the start of each level. Pop exactly that many nodes into the current level vector and enqueue their children for the next level.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> res;
        if (!root) return res;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            int sz = q.size();
            vector<int> level;
            while (sz--) {
                TreeNode* node = q.front(); q.pop();
                level.push_back(node->val);
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
            res.push_back(move(level));
        }
        return res;
    }
};`,
        java: `class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> level = new ArrayList<>();
            while (sz-- > 0) {
                TreeNode node = q.poll();
                level.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
        python: `from collections import deque

class Solution:
    def levelOrder(self, root) -> list[list[int]]:
        if not root:
            return []
        res, q = [], deque([root])
        while q:
            level = []
            for _ in range(len(q)):
                node = q.popleft()
                level.append(node.val)
                if node.left:
                    q.append(node.left)
                if node.right:
                    q.append(node.right)
            res.append(level)
        return res`,
      },
    },
  },

  // ===================== GRAPHS =====================
  {
    title: 'Number of Islands',
    slug: 'number-of-islands',
    topic: 'Graphs',
    pattern: 'Grid Connected Components (DFS/BFS)',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/number-of-islands/',
    problemStatement:
      'Given an `m x n` 2D binary grid where `"1"` represents land and `"0"` represents water, return the number of islands. An island is formed by connecting adjacent lands horizontally or vertically.',
    constraints: ['1 <= m, n <= 300', 'grid[i][j] is "0" or "1".'],
    examples: [
      {
        input: 'grid = [["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]',
        output: '3',
        explanation: 'Three separate connected components of "1"s.',
      },
    ],
    bruteForce: {
      approach: 'BFS With Separate Visited Matrix',
      explanation:
        'Scan every cell. When finding an unvisited `"1"`, increment island count and run BFS using a separate `visited` matrix to mark its entire component.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      code: {
        cpp: `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        int m = grid.size(), n = grid[0].size(), count = 0;
        vector<vector<bool>> vis(m, vector<bool>(n, false));
        int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == '1' && !vis[r][c]) {
                    count++;
                    queue<pair<int,int>> q;
                    q.push({r, c});
                    vis[r][c] = true;
                    while (!q.empty()) {
                        auto [cr, cc] = q.front(); q.pop();
                        for (auto& d : dirs) {
                            int nr = cr + d[0], nc = cc + d[1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n &&
                                grid[nr][nc] == '1' && !vis[nr][nc]) {
                                vis[nr][nc] = true;
                                q.push({nr, nc});
                            }
                        }
                    }
                }
            }
        }
        return count;
    }
};`,
        java: `class Solution {
    public int numIslands(char[][] grid) {
        int m = grid.length, n = grid[0].length, count = 0;
        boolean[][] vis = new boolean[m][n];
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == '1' && !vis[r][c]) {
                    count++;
                    Queue<int[]> q = new ArrayDeque<>();
                    q.offer(new int[]{r, c});
                    vis[r][c] = true;
                    while (!q.isEmpty()) {
                        int[] cur = q.poll();
                        for (int[] d : dirs) {
                            int nr = cur[0] + d[0], nc = cur[1] + d[1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n &&
                                grid[nr][nc] == '1' && !vis[nr][nc]) {
                                vis[nr][nc] = true;
                                q.offer(new int[]{nr, nc});
                            }
                        }
                    }
                }
            }
        }
        return count;
    }
}`,
        python: `from collections import deque

class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        m, n = len(grid), len(grid[0])
        vis = set()
        count = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] == '1' and (r, c) not in vis:
                    count += 1
                    q = deque([(r, c)])
                    vis.add((r, c))
                    while q:
                        cr, cc = q.popleft()
                        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                            nr, nc = cr + dr, cc + dc
                            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == '1' and (nr, nc) not in vis:
                                vis.add((nr, nc))
                                q.append((nr, nc))
        return count`,
      },
    },
    optimized: {
      approach: 'In-Place DFS Flood Fill',
      explanation:
        'Sink visited land cells directly by changing `"1"` to `"0"` during DFS. Eliminates the separate visited matrix while visiting each cell at most once.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n) worst-case recursion stack',
      code: {
        cpp: `class Solution {
    void sink(vector<vector<char>>& grid, int r, int c) {
        if (r < 0 || r >= grid.size() || c < 0 || c >= grid[0].size() || grid[r][c] != '1') return;
        grid[r][c] = '0';
        sink(grid, r + 1, c);
        sink(grid, r - 1, c);
        sink(grid, r, c + 1);
        sink(grid, r, c - 1);
    }
public:
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int r = 0; r < grid.size(); r++) {
            for (int c = 0; c < grid[0].size(); c++) {
                if (grid[r][c] == '1') {
                    count++;
                    sink(grid, r, c);
                }
            }
        }
        return count;
    }
};`,
        java: `class Solution {
    private void sink(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') return;
        grid[r][c] = '0';
        sink(grid, r + 1, c);
        sink(grid, r - 1, c);
        sink(grid, r, c + 1);
        sink(grid, r, c - 1);
    }
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    sink(grid, r, c);
                }
            }
        }
        return count;
    }
}`,
        python: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        m, n = len(grid), len(grid[0])
        def sink(r: int, c: int):
            if r < 0 or r >= m or c < 0 or c >= n or grid[r][c] != '1':
                return
            grid[r][c] = '0'
            sink(r + 1, c)
            sink(r - 1, c)
            sink(r, c + 1)
            sink(r, c - 1)
        count = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] == '1':
                    count += 1
                    sink(r, c)
        return count`,
      },
    },
  },
  {
    title: 'BFS of Graph',
    slug: 'bfs-of-graph',
    topic: 'Graphs',
    pattern: 'Standard Queue BFS',
    difficulty: 'Easy',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1',
    problemStatement:
      'Given a connected undirected graph represented by an adjacency list `adj`, perform a Breadth-First Search (BFS) traversal starting from vertex `0` and return the list of visited nodes in order.',
    constraints: ['1 <= V <= 10^4', '0 <= adj[i][j] < V'],
    examples: [
      {
        input: 'adj = [[1, 2, 3], [], [4], [], []]',
        output: '[0, 1, 2, 3, 4]',
        explanation: 'Visit 0, then neighbors 1, 2, 3, then neighbor 4 of 2.',
      },
    ],
    bruteForce: {
      approach: 'Level Array Expansion (Without Queue)',
      explanation:
        'Use a current level list and build the next level list iteratively while marking nodes visited.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      code: {
        cpp: `class Solution {
public:
    vector<int> bfs(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> vis(V, false);
        vector<int> res, curr = {0};
        vis[0] = true;
        while (!curr.empty()) {
            vector<int> next;
            for (int u : curr) {
                res.push_back(u);
                for (int v : adj[u]) {
                    if (!vis[v]) {
                        vis[v] = true;
                        next.push_back(v);
                    }
                }
            }
            curr = move(next);
        }
        return res;
    }
};`,
        java: `class Solution {
    public ArrayList<Integer> bfs(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] vis = new boolean[V];
        ArrayList<Integer> res = new ArrayList<>();
        List<Integer> curr = new ArrayList<>();
        curr.add(0);
        vis[0] = true;
        while (!curr.isEmpty()) {
            List<Integer> next = new ArrayList<>();
            for (int u : curr) {
                res.add(u);
                for (int v : adj.get(u)) {
                    if (!vis[v]) {
                        vis[v] = true;
                        next.add(v);
                    }
                }
            }
            curr = next;
        }
        return res;
    }
}`,
        python: `class Solution:
    def bfs(self, adj: list[list[int]]) -> list[int]:
        vis = [False] * len(adj)
        vis[0] = True
        res, curr = [], [0]
        while curr:
            nxt = []
            for u in curr:
                res.append(u)
                for v in adj[u]:
                    if not vis[v]:
                        vis[v] = True
                        nxt.append(v)
            curr = nxt
        return res`,
      },
    },
    optimized: {
      approach: 'Queue-Based BFS Traversal',
      explanation:
        'Mark node `0` visited and push it to a queue. Repeatedly pop `u`, record it, and push every unvisited neighbor `v` while marking `vis[v] = true` immediately upon enqueueing so no node is queued twice.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      code: {
        cpp: `class Solution {
public:
    vector<int> bfs(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> vis(V, false);
        vector<int> res;
        queue<int> q;
        vis[0] = true;
        q.push(0);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            res.push_back(u);
            for (int v : adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.push(v);
                }
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    public ArrayList<Integer> bfs(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] vis = new boolean[V];
        ArrayList<Integer> res = new ArrayList<>();
        Queue<Integer> q = new ArrayDeque<>();
        vis[0] = true;
        q.offer(0);
        while (!q.isEmpty()) {
            int u = q.poll();
            res.add(u);
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.offer(v);
                }
            }
        }
        return res;
    }
}`,
        python: `from collections import deque

class Solution:
    def bfs(self, adj: list[list[int]]) -> list[int]:
        vis = [False] * len(adj)
        vis[0] = True
        q = deque([0])
        res = []
        while q:
            u = q.popleft()
            res.append(u)
            for v in adj[u]:
                if not vis[v]:
                    vis[v] = True
                    q.append(v)
        return res`,
      },
    },
  },
  {
    title: 'Course Schedule',
    slug: 'course-schedule',
    topic: 'Graphs',
    pattern: "Topological Sort (Kahn's Algorithm)",
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/course-schedule/',
    problemStatement:
      'There are `numCourses` courses labeled `0` to `numCourses - 1`. Given pairs `prerequisites[i] = [a, b]` meaning you must take course `b` before course `a`, return `true` if you can finish all courses.',
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
    examples: [
      {
        input: 'numCourses = 2, prerequisites = [[1, 0]]',
        output: 'true',
        explanation: 'Take course 0 then course 1.',
      },
      {
        input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]',
        output: 'false',
        explanation: 'Cycle between 0 and 1 makes completion impossible.',
      },
    ],
    bruteForce: {
      approach: '3-State DFS Cycle Detection',
      explanation:
        'Run DFS from every unvisited node with states: `0 = unvisited`, `1 = visiting (in current stack)`, `2 = done`. Finding a neighbor in state `1` proves a cycle exists.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      code: {
        cpp: `class Solution {
    bool hasCycle(int u, vector<vector<int>>& adj, vector<int>& state) {
        state[u] = 1;
        for (int v : adj[u]) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && hasCycle(v, adj, state)) return true;
        }
        state[u] = 2;
        return false;
    }
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses);
        for (auto& p : prerequisites) adj[p[1]].push_back(p[0]);
        vector<int> state(numCourses, 0);
        for (int i = 0; i < numCourses; i++) {
            if (state[i] == 0 && hasCycle(i, adj, state)) return false;
        }
        return true;
    }
};`,
        java: `class Solution {
    private boolean hasCycle(int u, List<List<Integer>> adj, int[] state) {
        state[u] = 1;
        for (int v : adj.get(u)) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && hasCycle(v, adj, state)) return true;
        }
        state[u] = 2;
        return false;
    }
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        for (int[] p : prerequisites) adj.get(p[1]).add(p[0]);
        int[] state = new int[numCourses];
        for (int i = 0; i < numCourses; i++) {
            if (state[i] == 0 && hasCycle(i, adj, state)) return false;
        }
        return true;
    }
}`,
        python: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        adj = [[] for _ in range(numCourses)]
        for a, b in prerequisites:
            adj[b].append(a)
        state = [0] * numCourses
        def has_cycle(u: int) -> bool:
            state[u] = 1
            for v in adj[u]:
                if state[v] == 1:
                    return True
                if state[v] == 0 and has_cycle(v):
                    return True
            state[u] = 2
            return False
        return all(state[i] != 0 or not has_cycle(i) for i in range(numCourses))`,
      },
    },
    optimized: {
      approach: "Kahn's Algorithm (Iterative BFS Topological Sort)",
      explanation:
        'Compute indegree of every course. Enqueue all courses with indegree 0. Repeatedly pop a course, decrement indegrees of its dependents, and enqueue any reaching 0. Return true iff all `numCourses` are processed.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      code: {
        cpp: `class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses);
        vector<int> indeg(numCourses, 0);
        for (auto& p : prerequisites) {
            adj[p[1]].push_back(p[0]);
            indeg[p[0]]++;
        }
        queue<int> q;
        for (int i = 0; i < numCourses; i++) {
            if (indeg[i] == 0) q.push(i);
        }
        int taken = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            taken++;
            for (int v : adj[u]) {
                if (--indeg[v] == 0) q.push(v);
            }
        }
        return taken == numCourses;
    }
};`,
        java: `class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[numCourses];
        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            indeg[p[0]]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.offer(i);
        int taken = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            taken++;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) q.offer(v);
            }
        }
        return taken == numCourses;
    }
}`,
        python: `from collections import deque

class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        adj = [[] for _ in range(numCourses)]
        indeg = [0] * numCourses
        for a, b in prerequisites:
            adj[b].append(a)
            indeg[a] += 1
        q = deque(i for i in range(numCourses) if indeg[i] == 0)
        taken = 0
        while q:
            u = q.popleft()
            taken += 1
            for v in adj[u]:
                indeg[v] -= 1
                if indeg[v] == 0:
                    q.append(v)
        return taken == numCourses`,
      },
    },
  },

  // ===================== GREEDY =====================
  {
    title: 'Assign Cookies',
    slug: 'assign-cookies',
    topic: 'Greedy',
    pattern: 'Sort + Smallest Fit',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/assign-cookies/',
    problemStatement:
      'Each child `i` has a greed factor `g[i]` and each cookie `j` has a size `s[j]`. A child is content if `s[j] >= g[i]`. Each child gets at most one cookie. Maximize the number of content children.',
    constraints: ['1 <= g.length <= 3 * 10^4', '0 <= s.length <= 3 * 10^4'],
    examples: [
      {
        input: 'g = [1, 2, 3], s = [1, 1]',
        output: '1',
        explanation: 'Only one child with greed 1 can be satisfied.',
      },
      {
        input: 'g = [1, 2], s = [1, 2, 3]',
        output: '2',
        explanation: 'Both children can be satisfied.',
      },
    ],
    bruteForce: {
      approach: 'Unsorted Smallest-Match Search',
      explanation:
        'For each child, scan all unused cookies to find the smallest cookie that satisfies `g[i]` and mark it used.',
      timeComplexity: 'O(n * m)',
      spaceComplexity: 'O(m)',
      code: {
        cpp: `class Solution {
public:
    int findContentChildren(vector<int>& g, vector<int>& s) {
        vector<bool> used(s.size(), false);
        int count = 0;
        for (int greed : g) {
            int bestIdx = -1;
            for (int j = 0; j < s.size(); j++) {
                if (!used[j] && s[j] >= greed && (bestIdx == -1 || s[j] < s[bestIdx])) {
                    bestIdx = j;
                }
            }
            if (bestIdx != -1) { used[bestIdx] = true; count++; }
        }
        return count;
    }
};`,
        java: `class Solution {
    public int findContentChildren(int[] g, int[] s) {
        boolean[] used = new boolean[s.length];
        int count = 0;
        for (int greed : g) {
            int bestIdx = -1;
            for (int j = 0; j < s.length; j++) {
                if (!used[j] && s[j] >= greed && (bestIdx == -1 || s[j] < s[bestIdx])) {
                    bestIdx = j;
                }
            }
            if (bestIdx != -1) { used[bestIdx] = true; count++; }
        }
        return count;
    }
}`,
        python: `class Solution:
    def findContentChildren(self, g: list[int], s: list[int]) -> int:
        used = [False] * len(s)
        count = 0
        for greed in g:
            best = -1
            for j, size in enumerate(s):
                if not used[j] and size >= greed and (best == -1 or size < s[best]):
                    best = j
            if best != -1:
                used[best] = True
                count += 1
        return count`,
      },
    },
    optimized: {
      approach: 'Sort Both + Two-Pointer Greedy',
      explanation:
        'Sort children by greed and cookies by size. Give the least greedy unsatisfied child the smallest cookie that fits; save larger cookies for greedier children.',
      timeComplexity: 'O(n log n + m log m)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int findContentChildren(vector<int>& g, vector<int>& s) {
        sort(g.begin(), g.end());
        sort(s.begin(), s.end());
        int i = 0, j = 0;
        while (i < g.size() && j < s.size()) {
            if (s[j] >= g[i]) i++;
            j++;
        }
        return i;
    }
};`,
        java: `class Solution {
    public int findContentChildren(int[] g, int[] s) {
        Arrays.sort(g);
        Arrays.sort(s);
        int i = 0, j = 0;
        while (i < g.length && j < s.length) {
            if (s[j] >= g[i]) i++;
            j++;
        }
        return i;
    }
}`,
        python: `class Solution:
    def findContentChildren(self, g: list[int], s: list[int]) -> int:
        g.sort()
        s.sort()
        i = j = 0
        while i < len(g) and j < len(s):
            if s[j] >= g[i]:
                i += 1
            j += 1
        return i`,
      },
    },
  },
  {
    title: 'Jump Game',
    slug: 'jump-game',
    topic: 'Greedy',
    pattern: 'Farthest Reach Tracking',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/jump-game/',
    problemStatement:
      'You are given an integer array `nums` where `nums[i]` represents your maximum jump length from index `i`. Starting at index `0`, return `true` if you can reach the last index, or `false` otherwise.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^5'],
    examples: [
      {
        input: 'nums = [2, 3, 1, 1, 4]',
        output: 'true',
        explanation: 'Jump 1 step to index 1, then 3 steps to the last index.',
      },
      {
        input: 'nums = [3, 2, 1, 0, 4]',
        output: 'false',
        explanation: 'You always land at index 3 where jump length is 0.',
      },
    ],
    bruteForce: {
      approach: 'Backtracking / DP Reachability',
      explanation:
        'Try every jump length from `1` up to `nums[i]` recursively, memoizing visited dead-end indices.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
    bool solve(int i, vector<int>& nums, vector<int>& memo) {
        if (i >= (int)nums.size() - 1) return true;
        if (memo[i] != -1) return memo[i];
        int farthest = min((int)nums.size() - 1, i + nums[i]);
        for (int nxt = i + 1; nxt <= farthest; nxt++) {
            if (solve(nxt, nums, memo)) return memo[i] = 1;
        }
        return memo[i] = 0;
    }
public:
    bool canJump(vector<int>& nums) {
        vector<int> memo(nums.size(), -1);
        return solve(0, nums, memo);
    }
};`,
        java: `class Solution {
    private boolean solve(int i, int[] nums, int[] memo) {
        if (i >= nums.length - 1) return true;
        if (memo[i] != -1) return memo[i] == 1;
        int far = Math.min(nums.length - 1, i + nums[i]);
        for (int nxt = i + 1; nxt <= far; nxt++) {
            if (solve(nxt, nums, memo)) { memo[i] = 1; return true; }
        }
        memo[i] = 0;
        return false;
    }
    public boolean canJump(int[] nums) {
        int[] memo = new int[nums.length];
        Arrays.fill(memo, -1);
        return solve(0, nums, memo);
    }
}`,
        python: `class Solution:
    def canJump(self, nums: list[int]) -> bool:
        n = len(nums)
        memo = {}
        def solve(i: int) -> bool:
            if i >= n - 1:
                return True
            if i in memo:
                return memo[i]
            for nxt in range(i + 1, min(n, i + nums[i] + 1)):
                if solve(nxt):
                    memo[i] = True
                    return True
            memo[i] = False
            return False
        return solve(0)`,
      },
    },
    optimized: {
      approach: 'Greedy Farthest Reachable Index',
      explanation:
        'Scan left to right tracking `reach`, the farthest index reachable so far. If `i > reach`, we are stuck and return false. Otherwise update `reach = max(reach, i + nums[i])`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int reach = 0;
        for (int i = 0; i < nums.size(); i++) {
            if (i > reach) return false;
            reach = max(reach, i + nums[i]);
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean canJump(int[] nums) {
        int reach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > reach) return false;
            reach = Math.max(reach, i + nums[i]);
        }
        return true;
    }
}`,
        python: `class Solution:
    def canJump(self, nums: list[int]) -> bool:
        reach = 0
        for i, step in enumerate(nums):
            if i > reach:
                return False
            reach = max(reach, i + step)
        return True`,
      },
    },
  },
  {
    title: 'N Meetings in One Room',
    slug: 'n-meetings-in-one-room',
    topic: 'Greedy',
    pattern: 'Interval Scheduling (Earliest Finish)',
    difficulty: 'Easy',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1',
    problemStatement:
      'There is one meeting room and `n` meetings given by `start[i]` and `end[i]`. Find the maximum number of meetings that can be held in the room such that the start time of the next meeting is strictly greater than the end time of the previous meeting.',
    constraints: ['1 <= n <= 10^5', '0 <= start[i] < end[i] <= 10^6'],
    examples: [
      {
        input: 'start = [1, 3, 0, 5, 8, 5], end = [2, 4, 6, 7, 9, 9]',
        output: '4',
        explanation: 'Meetings (1,2), (3,4), (5,7), (8,9) can all fit.',
      },
    ],
    bruteForce: {
      approach: 'Try All Compatible Subsets',
      explanation:
        'After sorting by start time, recursively try either taking the next compatible meeting or skipping it to maximize total count.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
    int solve(int i, int lastEnd, vector<pair<int,int>>& m) {
        if (i == m.size()) return 0;
        int skip = solve(i + 1, lastEnd, m);
        int take = (m[i].first > lastEnd) ? 1 + solve(i + 1, m[i].second, m) : 0;
        return max(skip, take);
    }
public:
    int maxMeetings(vector<int>& start, vector<int>& end) {
        vector<pair<int,int>> m;
        for (int i = 0; i < start.size(); i++) m.push_back({start[i], end[i]});
        sort(m.begin(), m.end());
        return solve(0, -1, m);
    }
};`,
        java: `class Solution {
    private int solve(int i, int lastEnd, int[][] m) {
        if (i == m.length) return 0;
        int skip = solve(i + 1, lastEnd, m);
        int take = m[i][0] > lastEnd ? 1 + solve(i + 1, m[i][1], m) : 0;
        return Math.max(skip, take);
    }
    public int maxMeetings(int[] start, int[] end) {
        int n = start.length;
        int[][] m = new int[n][2];
        for (int i = 0; i < n; i++) m[i] = new int[]{start[i], end[i]};
        Arrays.sort(m, (a, b) -> Integer.compare(a[0], b[0]));
        return solve(0, -1, m);
    }
}`,
        python: `class Solution:
    def maxMeetings(self, start: list[int], end: list[int]) -> int:
        m = sorted(zip(start, end))
        def solve(i: int, last_end: int) -> int:
            if i == len(m):
                return 0
            skip = solve(i + 1, last_end)
            take = 1 + solve(i + 1, m[i][1]) if m[i][0] > last_end else 0
            return max(skip, take)
        return solve(0, -1)`,
      },
    },
    optimized: {
      approach: 'Sort by Earliest End Time',
      explanation:
        'Always pick the compatible meeting that finishes earliest—it leaves the maximum remaining time for future meetings. Keep `lastEnd` and count each meeting with `start > lastEnd`.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    int maxMeetings(vector<int>& start, vector<int>& end) {
        vector<pair<int,int>> m;
        for (int i = 0; i < start.size(); i++) m.push_back({end[i], start[i]});
        sort(m.begin(), m.end());
        int count = 0, lastEnd = -1;
        for (auto& [e, s] : m) {
            if (s > lastEnd) {
                count++;
                lastEnd = e;
            }
        }
        return count;
    }
};`,
        java: `class Solution {
    public int maxMeetings(int[] start, int[] end) {
        int n = start.length;
        int[][] m = new int[n][2];
        for (int i = 0; i < n; i++) m[i] = new int[]{start[i], end[i]};
        Arrays.sort(m, (a, b) -> Integer.compare(a[1], b[1]));
        int count = 0, lastEnd = -1;
        for (int[] cur : m) {
            if (cur[0] > lastEnd) {
                count++;
                lastEnd = cur[1];
            }
        }
        return count;
    }
}`,
        python: `class Solution:
    def maxMeetings(self, start: list[int], end: list[int]) -> int:
        meetings = sorted(zip(start, end), key=lambda x: x[1])
        count = 0
        last_end = -1
        for s, e in meetings:
            if s > last_end:
                count += 1
                last_end = e
        return count`,
      },
    },
  },

  // ===================== DYNAMIC PROGRAMMING =====================
  {
    title: 'Climbing Stairs',
    slug: 'climbing-stairs',
    topic: 'Dynamic Programming',
    pattern: '1D Linear DP',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/climbing-stairs/',
    problemStatement:
      'You are climbing a staircase that takes `n` steps to reach the top. Each time you can climb either `1` or `2` steps. In how many distinct ways can you climb to the top?',
    constraints: ['1 <= n <= 45'],
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 or 2.' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, or 2+1.' },
    ],
    bruteForce: {
      approach: 'Naive Recursion',
      explanation: 'At step `n`, you came from either `n - 1` or `n - 2`. Without caching, calls grow exponentially.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
};`,
        java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
}`,
        python: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        return self.climbStairs(n - 1) + self.climbStairs(n - 2)`,
      },
    },
    optimized: {
      approach: 'Space-Optimized Bottom-Up DP',
      explanation: 'Since `dp[i] = dp[i-1] + dp[i-2]`, track only the last two counts (`prev2`, `prev1`) as you loop up to `n`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};`,
        java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
        python: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        prev2, prev1 = 1, 2
        for _ in range(3, n + 1):
            prev2, prev1 = prev1, prev1 + prev2
        return prev1`,
      },
    },
  },
  {
    title: 'House Robber',
    slug: 'house-robber',
    topic: 'Dynamic Programming',
    pattern: 'Pick / Skip 1D DP',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/house-robber/',
    problemStatement:
      'You are given an integer array `nums` representing the amount of money at each house along a street. You cannot rob two adjacent houses. Return the maximum amount of money you can rob.',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 400'],
    examples: [
      {
        input: 'nums = [1, 2, 3, 1]',
        output: '4',
        explanation: 'Rob house 0 (1) + house 2 (3) = 4.',
      },
      {
        input: 'nums = [2, 7, 9, 3, 1]',
        output: '12',
        explanation: 'Rob houses 0, 2, 4 -> 2 + 9 + 1 = 12.',
      },
    ],
    bruteForce: {
      approach: 'Recursive Pick / Skip',
      explanation: 'At index `i`, either rob it (`nums[i] + f(i+2)`) or skip it (`f(i+1)`). Take the max.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
    int solve(int i, vector<int>& nums) {
        if (i >= nums.size()) return 0;
        return max(nums[i] + solve(i + 2, nums), solve(i + 1, nums));
    }
public:
    int rob(vector<int>& nums) {
        return solve(0, nums);
    }
};`,
        java: `class Solution {
    private int solve(int i, int[] nums) {
        if (i >= nums.length) return 0;
        return Math.max(nums[i] + solve(i + 2, nums), solve(i + 1, nums));
    }
    public int rob(int[] nums) {
        return solve(0, nums);
    }
}`,
        python: `class Solution:
    def rob(self, nums: list[int]) -> int:
        def solve(i: int) -> int:
            if i >= len(nums):
                return 0
            return max(nums[i] + solve(i + 2), solve(i + 1))
        return solve(0)`,
      },
    },
    optimized: {
      approach: 'Rolling Two-Variable DP',
      explanation:
        'Keep `prev2` (best up to house `i-2`) and `prev1` (best up to house `i-1`). At house `i`, compute `curr = max(prev1, prev2 + nums[i])` and shift forward.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int rob(vector<int>& nums) {
        int prev2 = 0, prev1 = 0;
        for (int money : nums) {
            int curr = max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};`,
        java: `class Solution {
    public int rob(int[] nums) {
        int prev2 = 0, prev1 = 0;
        for (int money : nums) {
            int curr = Math.max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
        python: `class Solution:
    def rob(self, nums: list[int]) -> int:
        prev2 = prev1 = 0
        for money in nums:
            prev2, prev1 = prev1, max(prev1, prev2 + money)
        return prev1`,
      },
    },
  },
  {
    title: 'Coin Change',
    slug: 'coin-change',
    topic: 'Dynamic Programming',
    pattern: 'Unbounded Knapsack (Min Coins)',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/coin-change/',
    problemStatement:
      'You are given an integer array `coins` representing coin denominations and an integer `amount`. Return the fewest number of coins needed to make up that amount. If impossible, return `-1`. You have an infinite number of each coin.',
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    examples: [
      {
        input: 'coins = [1, 2, 5], amount = 11',
        output: '3',
        explanation: '11 = 5 + 5 + 1 uses 3 coins.',
      },
      {
        input: 'coins = [2], amount = 3',
        output: '-1',
        explanation: 'Amount 3 cannot be formed using only 2s.',
      },
    ],
    bruteForce: {
      approach: 'Try Every Coin Recursively',
      explanation:
        'Try subtracting every coin from `amount` recursively and return `1 + min(subproblem)`. Very slow due to repeated amounts.',
      timeComplexity: 'O(c^amount)',
      spaceComplexity: 'O(amount)',
      code: {
        cpp: `class Solution {
    int solve(vector<int>& coins, int rem) {
        if (rem == 0) return 0;
        if (rem < 0) return 1e9;
        int best = 1e9;
        for (int coin : coins) {
            best = min(best, 1 + solve(coins, rem - coin));
        }
        return best;
    }
public:
    int coinChange(vector<int>& coins, int amount) {
        int ans = solve(coins, amount);
        return ans >= 1e9 ? -1 : ans;
    }
};`,
        java: `class Solution {
    private int solve(int[] coins, int rem) {
        if (rem == 0) return 0;
        if (rem < 0) return 1_000_000_000;
        int best = 1_000_000_000;
        for (int coin : coins) {
            best = Math.min(best, 1 + solve(coins, rem - coin));
        }
        return best;
    }
    public int coinChange(int[] coins, int amount) {
        int ans = solve(coins, amount);
        return ans >= 1_000_000_000 ? -1 : ans;
    }
}`,
        python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        INF = float('inf')
        def solve(rem: int):
            if rem == 0:
                return 0
            if rem < 0:
                return INF
            return min(1 + solve(rem - c) for c in coins)
        ans = solve(amount)
        return -1 if ans == INF else ans`,
      },
    },
    optimized: {
      approach: 'Bottom-Up Tabulation DP',
      explanation:
        'Create `dp[a]` = minimum coins to form amount `a`, initialized to `amount + 1` (infinity) with `dp[0] = 0`. For each `a` from `1` to `amount` and each `coin <= a`, relax `dp[a] = min(dp[a], 1 + dp[a - coin])`.',
      timeComplexity: 'O(amount * coins)',
      spaceComplexity: 'O(amount)',
      code: {
        cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        int INF = amount + 1;
        vector<int> dp(amount + 1, INF);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a) dp[a] = min(dp[a], 1 + dp[a - coin]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
        java: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int INF = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a) dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
        python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        INF = amount + 1
        dp = [INF] * (amount + 1)
        dp[0] = 0
        for a in range(1, amount + 1):
            for coin in coins:
                if coin <= a:
                    dp[a] = min(dp[a], 1 + dp[a - coin])
        return -1 if dp[amount] > amount else dp[amount]`,
      },
    },
  },
];
