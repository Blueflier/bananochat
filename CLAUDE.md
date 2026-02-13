# bananochat - ML Visualization Project

## Project Overview
Educational animation tool that visualizes machine learning concepts step-by-step using Motion Canvas. Currently implements **micrograd** (backpropagation), adding **microgpt** (minimal GPT architecture).

## Architecture

### Current Structure
```
src/
├── App.tsx                    # Main app grid layout
├── components/
│   ├── CodePanel.tsx          # Code display with line highlighting
│   ├── CanvasPanel.tsx        # Motion Canvas renderer
│   └── ControlBar.tsx         # Step navigation controls
├── motion/
│   ├── scenes/
│   │   └── micrograd.tsx      # Backprop visualization scene
│   ├── components/
│   │   ├── ValueNode.tsx      # Computation graph value nodes
│   │   └── OpNode.tsx         # Operation nodes (+, *, etc)
│   └── lib/
│       ├── steps.ts           # Step definitions and code lines
│       └── graph.ts           # Graph layout data
└── store/
    └── useVisualizationStore  # Step state management
```

## microgpt Implementation Plan

### Source Material
Based on [@karpathy's microgpt gist](https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95)
- Pure Python GPT implementation
- 155 lines total
- Trains on character-level data (names.txt)
- Full training + inference loop

### High-Level Component Breakdown

#### 1. **Tokenization** (lines 14-19)
- Character-level vocab
- BOS token handling
- Text → token_ids conversion

#### 2. **Embeddings** (lines 54-68, 82-84)
- `wte`: Token embeddings [vocab_size × n_embd]
- `wpe`: Position embeddings [block_size × n_embd]
- Element-wise addition: `x = tok_emb + pos_emb`

#### 3. **Attention Mechanism** (lines 89-104)
- Query, Key, Value projections
- Multi-head split (n_head=4, head_dim=4)
- Scaled dot-product: `Q·K / √head_dim`
- Softmax → attention weights
- Weighted sum of Values
- Output projection

#### 4. **MLP Block** (lines 105-110)
- RMSNorm pre-normalization
- FC1: expand to 4×n_embd
- ReLU activation
- FC2: project back to n_embd
- Residual connection

#### 5. **Training Loop** (lines 114-139)
- Forward pass sequence
- Cross-entropy loss
- Backward pass (autograd)
- Adam optimizer update
- Learning rate decay

#### 6. **Inference/Generation** (lines 142-155)
- Autoregressive sampling
- Temperature control
- KV cache handling

### Complete Scene Breakdown (ALL 155 Lines)

#### **SECTION A: Foundation** (lines 1-24)
1. **A1: Setup** - Imports, random seed, dataset loading
2. **A2: Tokenization** - Character vocab, BOS token, vocab_size

#### **SECTION B: Autograd Engine** (lines 26-52)
3. **B1: Value Class** - The computational graph node
4. **B2: Forward Ops** - __add__, __mul__, __pow__, log, exp, relu
5. **B3: Backward Pass** - Topological sort & chain rule

#### **SECTION C: Model Parameters** (lines 54-68)
6. **C1: Hyperparameters** - n_embd, n_head, n_layer, block_size
7. **C2: Weight Initialization** - All weight matrices (wte, wpe, attn, mlp, lm_head)

#### **SECTION D: Helper Functions** (lines 70-82)
8. **D1: Linear** - Matrix-vector multiplication
9. **D2: Softmax** - Numerically stable softmax
10. **D3: RMSNorm** - Root mean square normalization

#### **SECTION E: Forward Pass Components** (lines 84-112)
11. **E1: Embeddings** - Token + position embeddings
12. **E2: Pre-Attention Norm** - RMSNorm before attention
13. **E3: Q, K, V Projections** - Linear projections
14. **E4: Multi-Head Split** - Splitting into attention heads
15. **E5: Attention Scores** - Scaled dot-product Q·K/√d
16. **E6: Attention Softmax** - Converting scores to weights
17. **E7: Value Aggregation** - Weighted sum of values
18. **E8: Attention Output** - Concatenate heads + output projection
19. **E9: Residual #1** - x = x + attention_output
20. **E10: Pre-MLP Norm** - RMSNorm before MLP
21. **E11: MLP Expand** - Linear expand to 4×n_embd
22. **E12: ReLU** - Non-linear activation
23. **E13: MLP Project** - Linear back to n_embd
24. **E14: Residual #2** - x = x + mlp_output
25. **E15: Final Output** - Linear to vocab_size logits

#### **SECTION F: Training** (lines 114-141)
26. **F1: Adam Setup** - Optimizer hyperparameters & buffers
27. **F2: Training Loop** - Iterate over steps
28. **F3: Document Sampling** - Pick random doc & tokenize
29. **F4: Forward Sequence** - Process each token in sequence
30. **F5: Loss Computation** - Negative log-likelihood
31. **F6: Backward Pass** - Call loss.backward()
32. **F7: Gradient Accumulation** - How gradients flow back
33. **F8: Adam Update** - First moment, second moment, parameter update
34. **F9: Learning Rate Decay** - Linear decay schedule
35. **F10: Gradient Zeroing** - Reset gradients for next step

#### **SECTION G: Inference** (lines 143-155)
36. **G1: Generation Setup** - Temperature, KV cache init
37. **G2: Autoregressive Loop** - Generate token-by-token
38. **G3: Temperature Sampling** - Controlling randomness
39. **G4: BOS Detection** - Stop when generating BOS

### Proposed Dropdown Organization (39 Total Scenes!)

```
MicroGrad
└── Backpropagation (existing)

MicroGPT
├── A. Foundation
│   ├── A1: Setup & Data
│   └── A2: Tokenization
├── B. Autograd Engine
│   ├── B1: Value Class
│   ├── B2: Forward Operations
│   └── B3: Backward Pass
├── C. Model Parameters
│   ├── C1: Hyperparameters
│   └── C2: Weight Initialization
├── D. Helper Functions
│   ├── D1: Linear
│   ├── D2: Softmax
│   └── D3: RMSNorm
├── E. Forward Pass (15 scenes!)
│   ├── E1: Embeddings
│   ├── E2-E9: Attention Block
│   └── E10-E15: MLP Block
├── F. Training (10 scenes!)
│   ├── F1-F5: Forward & Loss
│   └── F6-F10: Backward & Update
└── G. Inference (4 scenes!)
    └── G1-G4: Generation
```

## Technical Details

### Model Hyperparameters
```python
n_embd = 16        # embedding dimension
n_head = 4         # number of attention heads
n_layer = 1        # transformer layers
block_size = 16    # max sequence length
head_dim = 4       # n_embd // n_head
vocab_size = 27    # 26 chars + BOS
```

### Key Algorithms to Visualize

**RMSNorm**
```python
ms = sum(xi * xi for xi in x) / len(x)
scale = (ms + 1e-5) ** -0.5
return [xi * scale for xi in x]
```

**Attention**
```python
# For each head:
attn_logits = [sum(q[j] * k[t][j] for j in range(head_dim)) / head_dim**0.5
               for t in range(len(k))]
attn_weights = softmax(attn_logits)
head_out = [sum(attn_weights[t] * v[t][j] for t in range(len(v)))
            for j in range(head_dim)]
```

**Adam Optimizer**
```python
m[i] = beta1 * m[i] + (1 - beta1) * p.grad
v[i] = beta2 * v[i] + (1 - beta2) * p.grad ** 2
m_hat = m[i] / (1 - beta1 ** (step + 1))
v_hat = v[i] / (1 - beta2 ** (step + 1))
p.data -= lr_t * m_hat / (v_hat ** 0.5 + eps_adam)
```

## Unanswered Questions

### Scope & Complexity
1. Show all 4 attention heads simultaneously or one at a time?
2. Animate full block_size=16 sequence or shorter demo (4-6 tokens)?
3. Show single layer (n_layer=1) or allow multiple layer visualization?
4. Focus on training loop, inference, or both equally?

### Visual Design
5. Use 2D computation graph style (like micrograd) or matrix/tensor grid visualizations?
6. How to visualize high-dimensional embeddings (n_embd=16)?
   - Show all dimensions?
   - Show 2D projection?
   - Show subset of dimensions?
7. Color scheme for attention weights heatmap?

### Interactivity
8. Allow users to input custom text for tokenization?
9. Allow users to adjust temperature during generation?
10. Show live parameter updates during training or pre-computed snapshots?

### Implementation Details
11. Create separate scene files per section or single microgpt.tsx with sections?
12. Reuse micrograd's ValueNode/OpNode components or create new GPT-specific components?
13. Need new component types:
    - MatrixNode (for weight matrices)?
    - AttentionHeatmap?
    - SequenceNode (for token sequences)?
    - EmbeddingNode?

### Data & Performance
14. Pre-compute training states or run live micro-training in browser?
15. Use original names.txt dataset or custom minimal dataset?
16. How many training steps to show? (original uses 1000)

## Implementation Progress

### Phase 1: 15 Core Scenes ✅ COMPLETE
- [x] Defined 15 comprehensive scenes covering all microgpt.py components
- [x] Created AnimationSelector dropdown in CodePanel header
- [x] Fixed progress bar scaling to match scene step counts
- [x] Updated store for scene selection with reload logic
- [x] Created 1 fully animated scene (A2: Tokenization)
- [x] Created 14 placeholder scenes with correct slide structure

### Completed Files (16 Total Scenes)
```
src/
├── components/
│   ├── AnimationSelector.tsx       ✅ In CodePanel header
│   ├── AnimationSelector.css       ✅ Inline styling
│   ├── CodePanel.tsx               ✅ Dynamic code display
│   ├── ControlBar.tsx              ✅ Dynamic step count
│   └── ControlBar.css              ✅ Updated
├── motion/
│   ├── lib/
│   │   └── scenes.ts               ✅ 15 detailed scene definitions
│   └── scenes/
│       ├── micrograd.tsx           ✅ EXISTING (fully animated)
│       ├── gpt-a2-tokenization.tsx ✅ ANIMATED
│       ├── gpt-b1-value.tsx        ⚪ placeholder
│       ├── gpt-c2-weights.tsx      ⚪ placeholder
│       ├── gpt-d1-linear.tsx       ⚪ placeholder
│       ├── gpt-d2-softmax.tsx      ⚪ placeholder
│       ├── gpt-d3-rmsnorm.tsx      ⚪ placeholder
│       ├── gpt-e1-embeddings.tsx   ⚪ placeholder
│       ├── gpt-e3-qkv.tsx          ⚪ placeholder
│       ├── gpt-e5-attn-scores.tsx  ⚪ placeholder
│       ├── gpt-e6-attn-softmax.tsx ⚪ placeholder
│       ├── gpt-e7-attn-aggregate.tsx ⚪ placeholder
│       ├── gpt-e11-mlp.tsx         ⚪ placeholder
│       ├── gpt-f5-loss.tsx         ⚪ placeholder
│       ├── gpt-f8-adam.tsx         ⚪ placeholder
│       └── gpt-g2-generation.tsx   ⚪ placeholder
├── store/
│   └── useVisualizationStore.ts    ✅ Scene state management
├── types/
│   └── index.ts                    ✅ AnimationScene type
└── motion/
    └── project.ts                  ✅ All 16 scenes registered
```

### Phase 2: Core Components (NEXT)
- [ ] Design matrix visualization component
- [ ] Design attention heatmap component
- [ ] Design sequence/token display component
- [ ] Design embedding visualization

### Phase 3: Scene Implementation (NEXT)
- [ ] Tokenization scene - full implementation
- [ ] Embeddings scene - full implementation
- [ ] Attention mechanism scene (most complex)
- [ ] MLP scene - full implementation
- [ ] Training loop scene - full implementation
- [ ] Generation scene - full implementation

### Phase 4: Polish (LATER)
- [ ] Add smooth transitions between scenes
- [ ] Add loading states
- [ ] Error handling for scene switching
- [ ] Keyboard shortcuts for scene navigation

## Development Notes

### Motion Canvas Text Rendering Pattern

**Problem**: When creating custom Node components with text props, using `text={() => this.propName()}` doesn't work even with `declare readonly` signals.

**Solution**: Extract prop values in constructor and use them directly in JSX:

```typescript
export class ValueNode extends Node {
  public declare readonly label: SimpleSignal<string, this>;
  public declare readonly dataValue: SimpleSignal<number, this>;

  public constructor(props: ValueNodeProps) {
    super(props);

    // Extract values from props (handles both plain values and signals)
    const labelValue = typeof props.label === 'function' ? props.label() : props.label;
    const dataValueNum = typeof props.dataValue === 'function' ? props.dataValue() : props.dataValue;

    this.add(
      <Txt text={labelValue} ... />  // Use extracted value directly
      <Txt text={`${dataValueNum}`} ... />  // Convert to string
    );
  }
}
```

**For dynamic values** (that change during animation), use `createSignal()` instead:
```typescript
public readonly gradValue = createSignal(0);
// Then in JSX:
<Txt text={() => this.gradValue().toFixed(1)} ... />
// And update via: aNode().gradValue(newValue)
```

### Similar Projects for Reference
- [The Illustrated Transformer](http://jalammar.github.io/illustrated-transformer/)
- [Transformer Explainer](https://poloclub.github.io/transformer-explainer/)
- [LLM Visualization](https://bbycroft.net/llm)

### Keep in Mind
- Animations should explain the "why" not just the "what"
- Each step should be atomic and clearly labeled
- Code highlighting should sync with visual animation
- Prefer gradual reveals over all-at-once displays
