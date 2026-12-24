---
title: ezgillespz preprint posted on bioRxiv
tags: publications
---

**Robin Danko**'s preprint with **Achyudhan Kutuva**, [Efficient exact stochastic simulation of large biochemical networks and rule-based models on CPUs and GPUs](https://www.biorxiv.org/content/10.64898/2026.12.15.772956v1), is now on bioRxiv.
It introduces **ezgillespz**, an engine for exact stochastic simulation of reaction networks and rule-based models that runs the same kernels on CPUs and on NVIDIA and Apple Silicon GPUs.

<figure>
  <video controls playsinline preload="metadata" poster="{{ '/images/news/ezgillespz-lotka-volterra.jpg' | relative_url }}" style="width: 100%; height: auto;">
    <source src="{{ '/images/news/ezgillespz-lotka-volterra.mp4' | relative_url }}" type="video/mp4">
  </video>
  <figcaption>One exact simulation with ezgillespz, in which predators (pink) hunt prey (teal) on a grid of 65,536 squares. Video by Robin Danko.</figcaption>
</figure>

Robin's demonstration is a spatial version of the Lotka–Volterra predator–prey model, and every dot in it is one simulated animal.
Prey multiply, crowd each other out and are eaten by predators, which die over time.
Both species move between neighboring squares, and ezgillespz draws each event exactly from the reaction-diffusion master equation, which treats each square as well mixed and each move to a neighbor as one more reaction.
The run of 288 million events took 39 seconds on a desktop CPU.

On the CPU the throughput of ezgillespz stays nearly flat as networks grow, so on the largest networks in the benchmarks it is more than ten times faster than pSSAlib, bngsim, COPASI, libRoadRunner and JumpProcesses.
On one GPU it runs more than 10 billion events per second, on both NVIDIA and Apple Silicon hardware.
On rule-based models, its geometric-mean speedups over the network-free simulators NFsim, KaSim and RuleMonkey range from 36- to 224-fold on 16 CPU threads and from 237- to 1,015-fold on one GPU.
The code is at [rpdanko/ezgillespz](https://github.com/rpdanko/ezgillespz) and is free for academic researchers under a University of Pittsburgh license.
