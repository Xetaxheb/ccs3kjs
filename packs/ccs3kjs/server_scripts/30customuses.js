const playSound = 'playSound(net.minecraft.world.entity.Entity,net.minecraft.core.BlockPos,net.minecraft.sounds.SoundEvent,net.minecraft.sounds.SoundSource,float,float)'
const itembuffs = new Map([
    //[ item , [ effect, duration(S), level, stackable, sound(none) ] ]
    //['minecraft:',['minecraft:',60,0,true,'none']],
    ['minecraft:glowstone_dust',['minecraft:night_vision',60,,true]],
    // THIS IS SO SAD ALEXA PLAY DESPACITO ['minecraft:stick',['minecraft:blindness',10,,,'alexsmobs:april_fools_scream']],
])
const itemtooltips = new Map([
    //['minecraft:','Description'],
    ['minecraft:glowstone_dust','Might taste good...!'],
    ['minecraft:stick','Don\'t poke your eye out!'],
    ['hextale:alembic','Place above a heat source, add water and glass bottles, then sacrifice items for bottles of essence.'],
])

function itembuff(p,v) {
    if (v[1]==undefined){v[1]=60}
    if (v[2]==undefined){v[2]=0}
    let d = v[1]
    if (v[3]==true && p.getEffect(v[0]) != null) { d = p.getEffect(v[0]).duration+v[1]*20 } else {d = v[1]*20}
    p.potionEffects.add(v[0],d,v[2],false,true)
}
itembuffs.forEach((v,k) => {ItemEvents.rightClicked(k, e => {
    itembuff(e.player,v)
    e.item.count--
    if (v[4] != 'none') { e.level[playSound](null, e.player.block.pos, (v[4] || 'minecraft:block.glass.break'), 'PLAYERS', 1, 1) }
})})

function itemtooltip(e,k,v){e.modify(k,t=>{t.insert(1, Text.of(v))})}
itemtooltips.forEach((v,k) => {ItemEvents.modifyTooltips(e=>{itemtooltip(e,k,v)})})