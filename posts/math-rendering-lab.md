## LaTeX Rendering Lab

This placeholder note tests the blog's math rendering pipeline. Inline formulas should stay aligned with text, such as \(p(y \mid x)\), \(\mathrm{softmax}(z_i)\), and \(\alpha + \beta = 1\).

Block formulas should be centered, scroll safely on small screens, and remain readable:

$$
\mathrm{Attention}(Q,K,V)=\mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

For optimization notes, the blog should also render multi-line equations:

$$
\begin{aligned}
\mathcal{L}(\theta)
  &= -\sum_{t=1}^{T}\log p_\theta(y_t \mid y_{<t}, x),\\
\nabla_\theta \mathcal{L}
  &= \mathbb{E}_{(x,y)}\left[\nabla_\theta \ell_\theta(x,y)\right].
\end{aligned}
$$

> Placeholder direction: this page can become a living lab for derivations, experiment snippets, and visual explanations.

```python
loss = -logprob.mean()
loss.backward()
```
