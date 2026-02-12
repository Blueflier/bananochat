import type {AnimationScene} from '../../types';
import {STEPS as MICROGRAD_STEPS, CODE_LINES as MICROGRAD_CODE} from './steps';

// ═══════════════════════════════════════════════════════════
// MICROGRAD
// ═══════════════════════════════════════════════════════════

export const MICROGRAD_SCENE: AnimationScene = {
  id: 'micrograd',
  name: 'MicroGrad: Backpropagation',
  description: 'Automatic differentiation and gradient computation',
  category: 'micrograd',
  steps: MICROGRAD_STEPS,
  codeLines: MICROGRAD_CODE,
  codeFileName: 'micrograd.py',
};

// ═══════════════════════════════════════════════════════════
// MICROGPT - 15 CORE SCENES
// ═══════════════════════════════════════════════════════════

// A2: Tokenization
export const GPT_A2_TOKENIZATION: AnimationScene = {
  id: 'gpt-a2-tokenization',
  name: 'A2. Tokenization',
  description: 'Converting text to discrete token IDs',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-a2-tokenization:load-docs', lineIndex: 0, label: 'Load dataset'},
    {index: 1, slideName: 'gpt-a2-tokenization:build-vocab', lineIndex: 1, label: 'Build character vocabulary'},
    {index: 2, slideName: 'gpt-a2-tokenization:add-bos', lineIndex: 2, label: 'Add BOS (Beginning of Sequence) token'},
    {index: 3, slideName: 'gpt-a2-tokenization:tokenize', lineIndex: 3, label: 'Tokenize example text'},
    {index: 4, slideName: 'gpt-a2-tokenization:show-ids', lineIndex: 4, label: 'Show token IDs'},
  ],
  codeLines: [
    "docs = [l.strip() for l in open('input.txt')]",
    "uchars = sorted(set(''.join(docs)))",
    'BOS = len(uchars)  # Special token',
    "text = 'hello'",
    "tokens = [BOS] + [uchars.index(ch) for ch in text]",
  ],
  codeFileName: 'microgpt.py',
};

// B1: Value Class (Autograd)
export const GPT_B1_VALUE: AnimationScene = {
  id: 'gpt-b1-value',
  name: 'B1. Value Class (Autograd)',
  description: 'Computational graph node for automatic differentiation',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-b1-value:create', lineIndex: 0, label: 'Create Value node'},
    {index: 1, slideName: 'gpt-b1-value:forward', lineIndex: 1, label: 'Forward pass: build graph'},
    {index: 2, slideName: 'gpt-b1-value:topo-sort', lineIndex: 2, label: 'Topological sort'},
    {index: 3, slideName: 'gpt-b1-value:backward', lineIndex: 3, label: 'Backward: chain rule'},
    {index: 4, slideName: 'gpt-b1-value:gradients', lineIndex: 4, label: 'Gradients computed'},
  ],
  codeLines: [
    'v = Value(2.0)',
    'result = v * 3 + 5  # Build graph',
    'topo = topological_sort(result)',
    'result.backward()  # Compute gradients',
    'print(v.grad)  # Gradient w.r.t. v',
  ],
  codeFileName: 'microgpt.py',
};

// C2: Weight Initialization
export const GPT_C2_WEIGHTS: AnimationScene = {
  id: 'gpt-c2-weights',
  name: 'C2. Weight Initialization',
  description: 'Initialize all model parameters (embeddings, attention, MLP)',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-c2-weights:config', lineIndex: 0, label: 'Model config (n_embd=16, n_head=4)'},
    {index: 1, slideName: 'gpt-c2-weights:embeddings', lineIndex: 1, label: 'Token & position embeddings'},
    {index: 2, slideName: 'gpt-c2-weights:attention', lineIndex: 2, label: 'Attention weights (Q, K, V, O)'},
    {index: 3, slideName: 'gpt-c2-weights:mlp', lineIndex: 3, label: 'MLP weights (fc1, fc2)'},
    {index: 4, slideName: 'gpt-c2-weights:lm-head', lineIndex: 4, label: 'Language model head'},
  ],
  codeLines: [
    'n_embd = 16; n_head = 4; n_layer = 1',
    "wte = matrix(vocab_size, n_embd)  # Token embedding",
    'wq, wk, wv, wo = [matrix(n_embd, n_embd) for _ in range(4)]',
    'mlp_fc1 = matrix(4*n_embd, n_embd); mlp_fc2 = matrix(n_embd, 4*n_embd)',
    'lm_head = matrix(vocab_size, n_embd)',
  ],
  codeFileName: 'microgpt.py',
};

// D1: Linear Function
export const GPT_D1_LINEAR: AnimationScene = {
  id: 'gpt-d1-linear',
  name: 'D1. Linear Function',
  description: 'Matrix-vector multiplication (core building block)',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-d1-linear:setup', lineIndex: 0, label: 'Input vector x'},
    {index: 1, slideName: 'gpt-d1-linear:weights', lineIndex: 1, label: 'Weight matrix W'},
    {index: 2, slideName: 'gpt-d1-linear:multiply', lineIndex: 2, label: 'Compute W @ x'},
    {index: 3, slideName: 'gpt-d1-linear:result', lineIndex: 3, label: 'Output vector'},
  ],
  codeLines: [
    'x = [1.0, 2.0, 3.0]  # Input',
    'W = [[0.1, 0.2, 0.3], [0.4, 0.5, 0.6]]',
    'y = [sum(wi * xi for wi, xi in zip(wo, x)) for wo in W]',
    'print(y)  # [1.4, 3.2]',
  ],
  codeFileName: 'microgpt.py',
};

// D2: Softmax
export const GPT_D2_SOFTMAX: AnimationScene = {
  id: 'gpt-d2-softmax',
  name: 'D2. Softmax',
  description: 'Convert logits to probability distribution',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-d2-softmax:logits', lineIndex: 0, label: 'Input logits'},
    {index: 1, slideName: 'gpt-d2-softmax:subtract-max', lineIndex: 1, label: 'Subtract max (stability)'},
    {index: 2, slideName: 'gpt-d2-softmax:exp', lineIndex: 2, label: 'Exponentiate'},
    {index: 3, slideName: 'gpt-d2-softmax:normalize', lineIndex: 3, label: 'Normalize to sum=1'},
  ],
  codeLines: [
    'logits = [2.0, 1.0, 0.1]',
    'max_val = max(logits)  # 2.0',
    'exps = [(l - max_val).exp() for l in logits]',
    'probs = [e / sum(exps) for e in exps]  # [0.66, 0.24, 0.09]',
  ],
  codeFileName: 'microgpt.py',
};

// D3: RMSNorm
export const GPT_D3_RMSNORM: AnimationScene = {
  id: 'gpt-d3-rmsnorm',
  name: 'D3. RMSNorm',
  description: 'Root Mean Square normalization',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-d3-rmsnorm:input', lineIndex: 0, label: 'Input vector'},
    {index: 1, slideName: 'gpt-d3-rmsnorm:mean-square', lineIndex: 1, label: 'Compute mean of squares'},
    {index: 2, slideName: 'gpt-d3-rmsnorm:scale', lineIndex: 2, label: 'Compute scale factor'},
    {index: 3, slideName: 'gpt-d3-rmsnorm:normalize', lineIndex: 3, label: 'Scale each element'},
  ],
  codeLines: [
    'x = [1.0, 2.0, 3.0]',
    'ms = sum(xi * xi for xi in x) / len(x)  # 4.67',
    'scale = (ms + 1e-5) ** -0.5  # 0.462',
    'x_norm = [xi * scale for xi in x]  # [0.46, 0.92, 1.39]',
  ],
  codeFileName: 'microgpt.py',
};

// E1: Embeddings
export const GPT_E1_EMBEDDINGS: AnimationScene = {
  id: 'gpt-e1-embeddings',
  name: 'E1. Embeddings',
  description: 'Token embedding + Position embedding',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-e1-embeddings:token-id', lineIndex: 0, label: 'Token ID and position'},
    {index: 1, slideName: 'gpt-e1-embeddings:tok-lookup', lineIndex: 1, label: 'Token embedding lookup'},
    {index: 2, slideName: 'gpt-e1-embeddings:pos-lookup', lineIndex: 2, label: 'Position embedding lookup'},
    {index: 3, slideName: 'gpt-e1-embeddings:add', lineIndex: 3, label: 'Element-wise addition'},
  ],
  codeLines: [
    'token_id = 5; pos_id = 0',
    'tok_emb = wte[token_id]  # [16] vector',
    'pos_emb = wpe[pos_id]    # [16] vector',
    'x = [t + p for t, p in zip(tok_emb, pos_emb)]',
  ],
  codeFileName: 'microgpt.py',
};

// E3: Q, K, V Projections
export const GPT_E3_QKV: AnimationScene = {
  id: 'gpt-e3-qkv',
  name: 'E3. Q, K, V Projections',
  description: 'Project input to Query, Key, Value',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-e3-qkv:input', lineIndex: 0, label: 'Input embedding x'},
    {index: 1, slideName: 'gpt-e3-qkv:query', lineIndex: 1, label: 'Q = linear(x, Wq)'},
    {index: 2, slideName: 'gpt-e3-qkv:key', lineIndex: 2, label: 'K = linear(x, Wk)'},
    {index: 3, slideName: 'gpt-e3-qkv:value', lineIndex: 3, label: 'V = linear(x, Wv)'},
  ],
  codeLines: [
    'x = rmsnorm(x)  # [16] vector',
    'q = linear(x, wq)  # [16] -> [16]',
    'k = linear(x, wk)  # [16] -> [16]',
    'v = linear(x, wv)  # [16] -> [16]',
  ],
  codeFileName: 'microgpt.py',
};

// E5: Attention Scores
export const GPT_E5_ATTN_SCORES: AnimationScene = {
  id: 'gpt-e5-attn-scores',
  name: 'E5. Attention Scores',
  description: 'Compute Q·K / √d (scaled dot-product)',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-e5-attn-scores:setup', lineIndex: 0, label: 'Query and Keys'},
    {index: 1, slideName: 'gpt-e5-attn-scores:dot-product', lineIndex: 1, label: 'Dot product Q·K'},
    {index: 2, slideName: 'gpt-e5-attn-scores:scale', lineIndex: 2, label: 'Scale by √head_dim'},
    {index: 3, slideName: 'gpt-e5-attn-scores:scores', lineIndex: 3, label: 'Attention scores (logits)'},
  ],
  codeLines: [
    'q_h = q[0:4]  # Head 0 query [4]',
    'k_h = [k[0:4] for k in keys]  # All keys for head 0',
    'scores = [sum(q_h[j] * k_t[j] for j in range(4)) for k_t in k_h]',
    'scores = [s / (4 ** 0.5) for s in scores]  # Scale by √4 = 2',
  ],
  codeFileName: 'microgpt.py',
};

// E6: Attention Softmax
export const GPT_E6_ATTN_SOFTMAX: AnimationScene = {
  id: 'gpt-e6-attn-softmax',
  name: 'E6. Attention Softmax',
  description: 'Convert attention scores to weights (probabilities)',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-e6-attn-softmax:scores', lineIndex: 0, label: 'Attention scores'},
    {index: 1, slideName: 'gpt-e6-attn-softmax:softmax', lineIndex: 1, label: 'Apply softmax'},
    {index: 2, slideName: 'gpt-e6-attn-softmax:weights', lineIndex: 2, label: 'Attention weights'},
    {index: 3, slideName: 'gpt-e6-attn-softmax:visualize', lineIndex: 3, label: 'Heatmap visualization'},
  ],
  codeLines: [
    'scores = [0.5, 0.3, 0.1]  # From previous step',
    'weights = softmax(scores)',
    'print(weights)  # [0.46, 0.33, 0.22]',
    '# weights sum to 1.0',
  ],
  codeFileName: 'microgpt.py',
};

// E7: Value Aggregation
export const GPT_E7_ATTN_AGGREGATE: AnimationScene = {
  id: 'gpt-e7-attn-aggregate',
  name: 'E7. Value Aggregation',
  description: 'Weighted sum of values using attention weights',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-e7-attn-aggregate:weights', lineIndex: 0, label: 'Attention weights'},
    {index: 1, slideName: 'gpt-e7-attn-aggregate:values', lineIndex: 1, label: 'Value vectors'},
    {index: 2, slideName: 'gpt-e7-attn-aggregate:weighted-sum', lineIndex: 2, label: 'Compute weighted sum'},
    {index: 3, slideName: 'gpt-e7-attn-aggregate:output', lineIndex: 3, label: 'Head output'},
  ],
  codeLines: [
    'weights = [0.46, 0.33, 0.22]',
    'v_h = [[...], [...], [...]]  # 3 value vectors',
    'head_out = [sum(weights[t] * v_h[t][j] for t in range(3))',
    '            for j in range(4)]  # [4] output',
  ],
  codeFileName: 'microgpt.py',
};

// E11: MLP Block
export const GPT_E11_MLP: AnimationScene = {
  id: 'gpt-e11-mlp',
  name: 'E11. MLP Block',
  description: 'Feed-forward network: expand → ReLU → project',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-e11-mlp:input', lineIndex: 0, label: 'Input from attention'},
    {index: 1, slideName: 'gpt-e11-mlp:expand', lineIndex: 1, label: 'Expand 4x (fc1)'},
    {index: 2, slideName: 'gpt-e11-mlp:relu', lineIndex: 2, label: 'ReLU activation'},
    {index: 3, slideName: 'gpt-e11-mlp:project', lineIndex: 3, label: 'Project back (fc2)'},
    {index: 4, slideName: 'gpt-e11-mlp:residual', lineIndex: 4, label: 'Add residual connection'},
  ],
  codeLines: [
    'x = rmsnorm(x)  # [16]',
    'x = linear(x, mlp_fc1)  # [16] -> [64]',
    'x = [xi.relu() for xi in x]  # [64]',
    'x = linear(x, mlp_fc2)  # [64] -> [16]',
    'x = x + x_residual  # Residual connection',
  ],
  codeFileName: 'microgpt.py',
};

// F5: Loss Computation
export const GPT_F5_LOSS: AnimationScene = {
  id: 'gpt-f5-loss',
  name: 'F5. Loss Computation',
  description: 'Cross-entropy loss (negative log-likelihood)',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-f5-loss:logits', lineIndex: 0, label: 'Model outputs logits'},
    {index: 1, slideName: 'gpt-f5-loss:softmax', lineIndex: 1, label: 'Convert to probabilities'},
    {index: 2, slideName: 'gpt-f5-loss:target', lineIndex: 2, label: 'Get target token probability'},
    {index: 3, slideName: 'gpt-f5-loss:neg-log', lineIndex: 3, label: 'Negative log-likelihood'},
  ],
  codeLines: [
    'logits = gpt(token_id, pos_id, keys, values)  # [27]',
    'probs = softmax(logits)  # [27] sums to 1.0',
    'target_prob = probs[target_id]  # e.g., 0.3',
    'loss = -target_prob.log()  # 1.2',
  ],
  codeFileName: 'microgpt.py',
};

// F8: Adam Update
export const GPT_F8_ADAM: AnimationScene = {
  id: 'gpt-f8-adam',
  name: 'F8. Adam Optimizer',
  description: 'Adaptive moment estimation parameter updates',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-f8-adam:gradient', lineIndex: 0, label: 'Gradient from backward pass'},
    {index: 1, slideName: 'gpt-f8-adam:first-moment', lineIndex: 1, label: 'First moment (momentum)'},
    {index: 2, slideName: 'gpt-f8-adam:second-moment', lineIndex: 2, label: 'Second moment (variance)'},
    {index: 3, slideName: 'gpt-f8-adam:bias-correct', lineIndex: 3, label: 'Bias correction'},
    {index: 4, slideName: 'gpt-f8-adam:update', lineIndex: 4, label: 'Update parameter'},
  ],
  codeLines: [
    'grad = p.grad  # From loss.backward()',
    'm = beta1 * m + (1 - beta1) * grad',
    'v = beta2 * v + (1 - beta2) * grad**2',
    'm_hat = m / (1 - beta1**(step+1)); v_hat = v / (1 - beta2**(step+1))',
    'p.data -= lr * m_hat / (v_hat**0.5 + eps)',
  ],
  codeFileName: 'microgpt.py',
};

// G2: Generation Loop
export const GPT_G2_GENERATION: AnimationScene = {
  id: 'gpt-g2-generation',
  name: 'G2. Generation Loop',
  description: 'Autoregressive text generation',
  category: 'microgpt',
  steps: [
    {index: 0, slideName: 'gpt-g2-generation:start', lineIndex: 0, label: 'Start with BOS token'},
    {index: 1, slideName: 'gpt-g2-generation:forward', lineIndex: 1, label: 'Forward pass'},
    {index: 2, slideName: 'gpt-g2-generation:sample', lineIndex: 2, label: 'Sample next token'},
    {index: 3, slideName: 'gpt-g2-generation:append', lineIndex: 3, label: 'Append to sequence'},
    {index: 4, slideName: 'gpt-g2-generation:repeat', lineIndex: 4, label: 'Repeat until BOS or max length'},
  ],
  codeLines: [
    'token_id = BOS; sample = []',
    'logits = gpt(token_id, pos_id, keys, values)',
    'probs = softmax([l/temperature for l in logits])',
    'token_id = random.choices(range(vocab_size), weights=probs)[0]',
    'if token_id == BOS: break; sample.append(uchars[token_id])',
  ],
  codeFileName: 'microgpt.py',
};

// ═══════════════════════════════════════════════════════════
// ALL SCENES
// ═══════════════════════════════════════════════════════════

export const ALL_SCENES: AnimationScene[] = [
  MICROGRAD_SCENE,
  GPT_A2_TOKENIZATION,
  GPT_B1_VALUE,
  GPT_C2_WEIGHTS,
  GPT_D1_LINEAR,
  GPT_D2_SOFTMAX,
  GPT_D3_RMSNORM,
  GPT_E1_EMBEDDINGS,
  GPT_E3_QKV,
  GPT_E5_ATTN_SCORES,
  GPT_E6_ATTN_SOFTMAX,
  GPT_E7_ATTN_AGGREGATE,
  GPT_E11_MLP,
  GPT_F5_LOSS,
  GPT_F8_ADAM,
  GPT_G2_GENERATION,
];

export function getSceneById(id: string): AnimationScene | undefined {
  return ALL_SCENES.find(scene => scene.id === id);
}

export const SCENES_BY_CATEGORY = {
  micrograd: ALL_SCENES.filter(s => s.category === 'micrograd'),
  microgpt: ALL_SCENES.filter(s => s.category === 'microgpt'),
};
