//Logging
/*
ItemEvents.modification(event => {
  event.modify(/_helmet$|_chestplate$|_leggings$|_boots$/, item => {
    const itemId = item.item().id; 
    const modifiers = item.item().defaultAttributeModifiers.modifiers()
    if (!modifiers || modifiers.size() === 0) return
    modifiers.forEach(entry => {
      const attribute = entry.attribute()
      const modifier = entry.modifier()
      const slot = entry.slot()
      console.log(`[ARMOR][${itemId}] Attribute: ${attribute}`)
      console.log(`[ARMOR][${itemId}] Amount: ${modifier.amount()}`)
      console.log(`[ARMOR][${itemId}] ID: ${modifier.id()}`)
      console.log(`[ARMOR][${itemId}] Operation: ${modifier.operation()}`)
      console.log(`[ARMOR][${itemId}] Slot: ${slot}`)
      console.log('-------------------------------------')
    })
  })
  event.modify(/_sword$|_shovel$|_axe$|_pickaxe$|_hoe$/, item => {
    const itemId = item.item().id; 
    const modifiers = item.getAttributeModifiers().modifiers();
    if (!modifiers || modifiers.size() === 0) return
    modifiers.forEach(entry => {
      const attribute = entry.attribute()
      const modifier = entry.modifier()
      const slot = entry.slot()
      console.log(`[TOOL][${itemId}] Attribute: ${attribute}`)
      console.log(`[TOOL][${itemId}] Amount: ${modifier.amount()}`)
      console.log(`[TOOL][${itemId}] ID: ${modifier.id()}`)
      console.log(`[TOOL][${itemId}] Operation: ${modifier.operation()}`)
      console.log(`[TOOL][${itemId}] Slot: ${slot}`)
      console.log('-------------------------------------')
    })
  })
})
*/

