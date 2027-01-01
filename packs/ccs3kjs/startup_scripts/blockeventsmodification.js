BlockEvents.modification(event=> {
    event.modify("minecraft:sculk_vein", block => {
        block.pushReaction = PushReaction.DESTROY
    })
})