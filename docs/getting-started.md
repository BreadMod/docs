# Getting Started

BreadMod is a [Scratch](https://scratch.mit.edu/) mod that adds extra blocks and features to the Scratch programming language. It is built on top of [TurboWarp](https://turbowarp.org), which allows for a faster and smoother experience.

## Try it

You can try out BreadMod in your browser by visiting the [BreadMod Website](https://breadmod.devstuf.dev/). From there, you can click `See Inside` to open the BreadMod editor and start creating your own projects.

## Making your first project

Just like Scratch, you can drag blocks out from the "toolbox" on the left side of the screen and snap them together to create scripts.

You can start by making a script like this. We would go into detail but we don't want to spoil all the fun of finding the blocks!

```scratch
when green flag clicked
point in direction (45)
forever
	move (5) steps
	if on edge, bounce
end
```

You might have realised that the sprite flips upside down when it bounces. You can fix this by using this block:
```scratch
set rotation style [left-right v]
```

Although this simple project doesn't use any BreadMod-specific blocks, you can use them in your own projects, hopefully this has helped you enough to make your own projects.

## Next Steps

From here, you can start creating your very own projects! If you ever get stuck, you can check out the [Block Reference](/block-reference) to see what blocks are available and how to use them. You can also check out the [Examples](/examples).