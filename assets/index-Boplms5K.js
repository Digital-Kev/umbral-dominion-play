(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o=1024,l=e=>{let t=Math.floor(Math.sqrt(e));for(;t*t>e;)t--;for(;(t+1)*(t+1)<=e;)t++;return t},u=(e,t)=>l(e*e+t*t),d=(e,t,n)=>e<t?t:e>n?n:e,i=e=>Math.imul(e,1664525)+0x3c6ef35f>>>0,a=class{s;constructor(e){this.s=e>>>0}int(e){return this.s=i(this.s),Math.floor((this.s>>>8)*e/16777216)}},e=(e,t,n,r,i={})=>({name:e,damage:t,cooldown:n,range:r,targets:`ground`,type:`kinetic`,delivery:r<=.6?`melee`:`instant`,hits:1,minRange:0,splash:0,bounces:0,poison:0,poisonTime:0,projSpeed:14,anim:r<=.6?`slash`:`recoil`,animSpeed:1,...i}),s=`covenant`,c=(e,t,n,r)=>({id:e,race:s,kind:`unit`,name:t,desc:n,shards:r[0],ichor:r[1],time:r[2],supply:0,provides:0,hp:40,shield:0,armor:0,cls:`light`,bio:!0,radius:.3,speed:3,sight:8,fly:!1,detector:!1,cloaked:!1,energy:0,regen:0,weapons:[],abilities:[],requires:[],from:[],tech:!1,count:1,w:0,h:0,power:0,blight:0,bay:0,look:{scale:1,bulk:1,height:1,spikes:1,glow:1,hue:0,tint:1}}),t=(e,t,n,r,i,a,o,l,u,d,f={})=>({...c(e,t,n,r),supply:i,from:a.split(`,`),hp:o,cls:l,speed:u,radius:d,regen:s===`skarn`?.4:0,shield:0,...f}),n=(e,t,n,r,i,a,o=[],l={})=>({...c(e,t,n,r),kind:`building`,cls:`structure`,bio:s===`skarn`,armor:1,speed:0,w:i[0],h:i[1],hp:a,requires:o,sight:8,radius:Math.min(i[0],i[1])/2,regen:s===`skarn`?.8:0,...l}),r=[t(`servitor`,`Servitor`,`Gathers, builds and repairs.`,[50,0,13],1,`bastion`,60,`light`,3.7,.3,{worker:!0,weapons:[e(`Rivet cutter`,5,.7,.3)]}),t(`warden`,`Warden`,`Dependable rifle infantry. Hits ground and air.`,[50,0,16],1,`muster`,40,`light`,3.1,.28,{weapons:[e(`Hymn rifle`,6,.7,4.5,{targets:`both`})],abilities:[`stim`]}),t(`cinderguard`,`Cinderguard`,`Short-range fire that burns clustered light units.`,[50,25,16],1,`muster`,60,`light`,3.1,.3,{armor:1,requires:[`vault`],weapons:[e(`Censer flame`,9,.9,2,{type:`blast`,delivery:`line`,splash:.7,hits:1})],abilities:[`stim`]}),t(`chirurgeon`,`Chirurgeon`,`Heals nearby living allies using energy.`,[50,25,19],1,`muster`,60,`light`,3.1,.28,{armor:1,energy:200,requires:[`vault`],sight:9,abilities:[`heal`]}),t(`duskblade`,`Duskblade`,`Cloaking marksman. Executes key living targets.`,[75,75,30],1,`muster`,50,`light`,3.2,.28,{tech:!0,requires:[`engine`],energy:200,sight:9,weapons:[e(`Widow bolt`,12,.95,6.5,{type:`blast`,targets:`both`})],abilities:[`cloak`,`snipe`]}),t(`outrider`,`Outrider`,`Very fast bike for raids and scouting.`,[75,0,19],2,`foundry`,80,`medium`,5.2,.42,{bio:!1,weapons:[e(`Shrapnel launcher`,20,1.25,5,{type:`blast`,delivery:`projectile`})]}),t(`bulwark`,`Bulwark`,`Battle tank. Anchors itself for very long-range siege.`,[150,100,32],2,`foundry`,150,`heavy`,3,.52,{bio:!1,armor:1,tech:!0,sight:10,weapons:[e(`Reliquary cannon`,30,1.55,7,{type:`pierce`})],abilities:[`siege`]}),t(`bulwark_siege`,`Bulwark (anchored)`,`Cannot move. Shells everything around the target.`,[150,100,32],2,``,150,`heavy`,0,.52,{bio:!1,armor:1,sight:10,modeOf:`bulwark`,weapons:[e(`Judgement mortar`,60,3.2,11,{type:`pierce`,splash:1.1,minRange:2,anim:`slam`})],abilities:[`siege`]}),t(`pallbearer`,`Pallbearer`,`Walker with flak racks. The backbone against air.`,[100,50,25],2,`foundry`,115,`heavy`,3.1,.48,{bio:!1,armor:1,requires:[`crypt`],weapons:[e(`Twin autocannon`,11,.95,5),e(`Flak rack`,20,.95,7,{targets:`air`,type:`pierce`,delivery:`projectile`,projSpeed:18})]}),t(`gravehawk`,`Gravehawk`,`Fast strike flyer. Can learn to cloak.`,[150,100,38],2,`skydock`,120,`heavy`,5,.45,{bio:!1,fly:!0,energy:200,weapons:[e(`Las-burst`,9,1.2,5),e(`Talon missiles`,20,.95,5,{targets:`air`,type:`pierce`,delivery:`projectile`,projSpeed:18})],abilities:[`cloak`]}),t(`censer`,`Censer`,`Flying detector. Strips shields and energy.`,[100,175,45],2,`skydock`,200,`heavy`,3.8,.5,{bio:!1,fly:!0,armor:1,detector:!0,energy:200,sight:10,tech:!0,requires:[`engine`],abilities:[`nullpulse`]}),t(`thunderhead`,`Thunderhead`,`Rocket gunship that shreds groups of flyers and strafes the ground.`,[225,125,38],3,`skydock`,200,`heavy`,4.4,.52,{bio:!1,fly:!0,armor:2,tech:!0,weapons:[e(`Halo rockets`,9,1.9,6,{targets:`air`,type:`blast`,delivery:`projectile`,splash:1.2,hits:4,projSpeed:14}),e(`Chin cannon`,14,.9,5)]}),t(`ferryman`,`Ferryman`,`Armored dropship. Carries ground units over any terrain.`,[100,50,28],2,`skydock`,160,`heavy`,4.2,.6,{bio:!1,fly:!0,armor:1,bay:8}),t(`basilica`,`Basilica`,`Titan. A flying fortress with a judgement cannon.`,[400,300,90],7,`skydock`,520,`heavy`,2.1,1,{bio:!1,fly:!0,armor:3,energy:200,tech:!0,sight:11,requires:[`engine`,`sanctorum`],weapons:[e(`Choir batteries`,26,1.2,6,{targets:`both`})],abilities:[`judgement`]}),n(`bastion`,`Bastion`,`Main base. Trains Servitors and stores resources.`,[400,0,75],[4,3],1500,[],{main:!0,provides:12,energy:200,bio:!1,sight:10,abilities:[`scan`]}),n(`cell`,`Reliquary Cell`,`Provides supply.`,[100,0,25],[3,2],500,[],{provides:8}),n(`siphon`,`Ichor Siphon`,`Lets workers gather ichor. Build on an ichor well.`,[100,0,25],[4,2],750,[],{extractor:!0}),n(`muster`,`Muster Hall`,`Trains infantry.`,[150,0,50],[4,3],1e3,[`bastion`],{addons:!0}),n(`crypt`,`Armory Crypt`,`Researches weapons and armor. Unlocks turrets and Pallbearers.`,[125,0,38],[4,3],850,[`muster`]),n(`vault`,`Vault of Names`,`Infantry training. Unlocks Cinderguards, Chirurgeons and the Bastion scan.`,[150,0,50],[3,2],600,[`muster`]),n(`spike`,`Bolt Turret`,`Anti-air turret. Detects hidden units.`,[75,0,19],[2,2],200,[`crypt`],{cls:`heavy`,detector:!0,sight:10,weapons:[e(`Bolt salvo`,20,.95,7,{targets:`air`,type:`pierce`,delivery:`projectile`,projSpeed:18})]}),n(`sentinel`,`Sentinel Gun`,`Ground defense turret.`,[125,0,25],[2,2],300,[`muster`],{cls:`heavy`,armor:1,sight:9,weapons:[e(`Hammer gun`,14,.75,6.5)]}),n(`foundry`,`Foundry`,`Builds machines.`,[200,100,50],[4,3],1250,[`muster`],{addons:!0}),n(`skydock`,`Skydock`,`Builds flyers.`,[150,100,44],[4,3],1300,[`foundry`],{addons:!0}),n(`engine`,`Cathedral Engine`,`Advanced research. Unlocks Duskblades and Censers.`,[100,150,38],[4,3],850,[`skydock`]),n(`sanctorum`,`Sanctorum`,`Consecrates titans. Unlocks the Basilica.`,[150,150,50],[3,2],750,[`engine`])];s=`skarn`;var f=[t(`gnawer`,`Gnawer`,`Gathers, and sacrifices itself to become a building.`,[50,0,13],1,`maw`,40,`light`,3.7,.3,{worker:!0,weapons:[e(`Mandibles`,5,.9,.3)]}),t(`drifter`,`Drifter`,`Provides supply. Slow flying eye that detects hidden units.`,[100,0,25],0,`maw`,200,`heavy`,1,.6,{fly:!0,provides:8,detector:!0,sight:9}),t(`ripper`,`Ripper`,`Hatches in pairs. Fast, cheap, deadly in numbers.`,[50,0,18],.5,`maw`,35,`light`,4.2,.24,{count:2,requires:[`pit`],weapons:[e(`Claws`,5,.35,.25,{anim:`lunge`,animSpeed:1.4})]}),t(`maulworm`,`Maulworm`,`Tough front-line crawler with a short acid spit.`,[75,25,20],1.5,`maw`,125,`medium`,3.3,.42,{armor:1,requires:[`pit`,`den`],weapons:[e(`Acid maw`,11,1.1,2.5,{delivery:`projectile`,type:`venom`,poison:3,poisonTime:3,projSpeed:12})]}),t(`burster`,`Burster`,`Explodes on contact, drenching an area in acid.`,[40,20,18],.5,`maw`,30,`light`,4,.28,{requires:[`pit`,`den`],weapons:[e(`Rupture`,32,1,.3,{delivery:`suicide`,type:`blast`,splash:1.5,anim:`pulse`})]}),t(`spitter`,`Spitter`,`Ranged poison spines. Hits ground and air. Shields block the poison.`,[75,25,18],1,`maw`,75,`medium`,3.1,.3,{requires:[`venom`],weapons:[e(`Venom spine`,9,.65,4.5,{targets:`both`,type:`pierce`,delivery:`projectile`,poison:3,poisonTime:3,projSpeed:20})]}),t(`lurkfang`,`Lurkfang`,`Attacks only while burrowed, sending spines in a line.`,[125,125,38],2,`maw`,125,`heavy`,3.6,.45,{armor:1,requires:[`warren`],weapons:[e(`Spine wave`,20,1.55,6,{delivery:`line`,splash:.6,burrowedOnly:!0,anim:`slam`})],abilities:[`burrow`]}),t(`shrieker`,`Shrieker`,`Agile flyer whose glaive bounces between targets.`,[100,100,25],2,`maw`,120,`light`,5,.42,{fly:!0,requires:[`roost`],weapons:[e(`Bone glaive`,9,1.4,3.5,{targets:`both`,delivery:`chain`,bounces:2,anim:`lunge`})]}),t(`plaguewing`,`Plaguewing`,`Slow flyer that bombards ground targets from afar.`,[150,125,32],2.5,`maw`,150,`heavy`,2.2,.55,{fly:!0,armor:2,requires:[`roost`,`throne`],weapons:[e(`Plague bile`,20,1.3,8,{delivery:`projectile`,type:`venom`,poison:3,poisonTime:4,projSpeed:9})]}),t(`gullet`,`Gullet`,`Swallows ground broods whole and spits them out elsewhere.`,[75,75,28],2,`maw`,180,`medium`,4,.6,{fly:!0,armor:1,bay:8,requires:[`roost`]}),t(`broodmother`,`Broodmother`,`Flying caster. Slows armies and spreads poison clouds.`,[100,125,32],2,`maw`,120,`medium`,4.4,.5,{fly:!0,energy:200,sight:10,requires:[`elder`,`roost`],abilities:[`ensnare`,`miasma`]}),t(`rotcaller`,`Rotcaller`,`Raises shrouds that stop ranged attacks on ground units.`,[50,125,32],2,`maw`,80,`medium`,3.2,.42,{armor:1,energy:200,requires:[`cathedral`],sight:10,abilities:[`shroud`,`devour`]}),t(`behemoth`,`Behemoth`,`Titan. A living siege ram with scything tusks.`,[250,200,50],5,`maw`,390,`heavy`,3.6,.85,{armor:2,requires:[`womb`],weapons:[e(`Scythe tusks`,22,.7,.6,{splash:.7,anim:`slash`})]}),n(`maw`,`Hive Maw`,`Main base. Grows larvae, spreads blight, stores resources.`,[350,0,75],[4,3],1250,[],{main:!0,provides:4,blight:9,sight:9}),n(`elder`,`Elder Maw`,`Evolved Maw. Opens advanced structures.`,[150,100,60],[4,3],1800,[`pit`],{main:!0,provides:4,blight:10,sight:10,morphOf:`maw`}),n(`throne`,`Throne Maw`,`Final Maw. Opens the deadliest broods.`,[200,150,75],[4,3],2500,[`warren`],{main:!0,provides:4,blight:11,sight:11,morphOf:`elder`}),n(`gland`,`Ichor Gland`,`Lets workers gather ichor. Build on an ichor well.`,[50,0,25],[4,2],750,[],{extractor:!0}),n(`node`,`Blight Node`,`Spreads blight so you can build further out.`,[75,0,13],[2,2],400,[],{blight:9}),n(`pit`,`Spawning Pit`,`Unlocks Rippers and defenses.`,[200,0,50],[3,2],750,[`maw`]),n(`den`,`Carapace Den`,`Evolves attacks and armor. Unlocks Maulworms and Bursters.`,[100,0,25],[3,2],750,[`pit`]),n(`barb`,`Barb Stalk`,`Ground defense. Detects hidden units.`,[125,0,25],[2,2],300,[`pit`],{cls:`heavy`,armor:1,detector:!0,sight:9,weapons:[e(`Impaler`,34,1.4,6.5,{type:`pierce`,anim:`lunge`})]}),n(`spore`,`Spore Stalk`,`Anti-air defense. Detects hidden units.`,[100,0,25],[2,2],350,[`den`],{cls:`heavy`,detector:!0,sight:9,weapons:[e(`Spore burst`,15,.65,7,{targets:`air`,delivery:`projectile`})]}),n(`venom`,`Venom Den`,`Unlocks Spitters.`,[100,50,25],[3,2],850,[`pit`]),n(`warren`,`Lurking Warren`,`Unlocks Lurkfangs and the Throne Maw.`,[100,100,38],[3,2],850,[`elder`,`venom`]),n(`roost`,`Wing Roost`,`Unlocks flying broods and their evolutions.`,[200,150,75],[2,2],600,[`elder`]),n(`cathedral`,`Rot Cathedral`,`Unlocks Rotcallers.`,[100,100,38],[4,2],850,[`throne`]),n(`womb`,`Titan Womb`,`Unlocks the Behemoth.`,[150,200,50],[3,2],700,[`throne`])];s=`aelyth`;var p=[t(`acolyte`,`Acolyte`,`Gathers, and summons buildings without staying.`,[50,0,13],1,`nexus`,20,`light`,3.7,.3,{shield:20,worker:!0,bio:!1,weapons:[e(`Spark`,5,.9,.3)]}),t(`sworn`,`Sworn Blade`,`Hard-hitting warrior with twin lightning blades.`,[100,0,24],2,`gate`,100,`light`,3.2,.34,{shield:74,armor:1,weapons:[e(`Storm blades`,8,.88,.35,{hits:2})]}),t(`strider`,`Arcstrider`,`Four-legged gun platform. Hits ground and air.`,[125,50,30],2,`gate`,100,`heavy`,3.6,.46,{bio:!1,shield:80,armor:1,requires:[`core`],weapons:[e(`Phase lance`,20,1.18,4.8,{targets:`both`,type:`pierce`,delivery:`projectile`,projSpeed:18})]}),t(`veilwalker`,`Veilwalker`,`Permanently cloaked assassin.`,[125,100,32],2,`gate`,80,`light`,3.6,.32,{shield:40,armor:1,cloaked:!0,requires:[`archive`],weapons:[e(`Null blade`,40,1.25,.35,{type:`arcane`})]}),t(`stormcaller`,`Stormcaller`,`Spirit caster. Calls down lightning storms.`,[50,150,32],2,`gate`,40,`light`,2.8,.3,{shield:40,energy:200,requires:[`archive`],abilities:[`storm`]}),t(`revenant`,`Revenant`,`Bound storm spirit. Lightning leaps between enemies.`,[150,200,40],4,`gate`,20,`heavy`,3.5,.5,{bio:!1,shield:330,requires:[`archive`],weapons:[e(`Spirit lightning`,26,.95,2.5,{targets:`both`,type:`arcane`,delivery:`chain`,bounces:3,anim:`pulse`})]}),t(`wisp`,`Wisp Eye`,`Cloaked flying detector.`,[25,75,25],1,`forgeworks`,40,`light`,2.6,.3,{bio:!1,fly:!0,shield:20,cloaked:!0,detector:!0,sight:10,requires:[`observatory`]}),t(`aegis`,`Aegis`,`Heavy construct built to break armor.`,[225,100,38],4,`forgeworks`,200,`heavy`,2.8,.55,{bio:!1,shield:100,armor:1,weapons:[e(`Twin disruptors`,25,1.1,5.5,{type:`pierce`,hits:2})]}),t(`prism`,`Prism Colossus`,`Sweeps a burning beam across groups of ground units.`,[275,125,50],5,`forgeworks`,160,`heavy`,2.6,.6,{bio:!1,shield:120,requires:[`observatory`],weapons:[e(`Prism sweep`,24,1.6,7,{delivery:`beam`,splash:1.3,type:`kinetic`,anim:`pulse`})]}),t(`pilgrim`,`Pilgrim Ark`,`Carries ground units folded in light. Its shield recharges.`,[175,0,28],2,`forgeworks`,80,`heavy`,4.2,.55,{bio:!1,fly:!0,shield:100,armor:1,bay:8}),t(`skylance`,`Skylance`,`Swift interceptor. Arcs lightning through flyers.`,[150,100,28],2,`astral`,110,`medium`,5.2,.45,{bio:!1,fly:!0,shield:80,armor:1,weapons:[e(`Arc net`,9,.6,5,{targets:`air`,type:`blast`,splash:.9,delivery:`beam`}),e(`Needle beam`,9,1.1,4)]}),t(`nullship`,`Nullship`,`Support ship that freezes units out of time.`,[125,200,55],4,`astral`,200,`heavy`,3.4,.6,{bio:!1,fly:!0,shield:150,armor:1,energy:200,sight:10,requires:[`archive`],weapons:[e(`Void bolt`,10,1.6,5,{targets:`both`,type:`pierce`,delivery:`projectile`})],abilities:[`stasis`]}),t(`eidolon`,`Eidolon`,`Titan. An ancestral spirit whose storm hits many at once.`,[375,275,90],6,`astral`,320,`heavy`,2.3,1,{bio:!1,fly:!0,shield:220,armor:3,sight:11,requires:[`beacon`],weapons:[e(`Ancestral storm`,30,1.3,7.5,{targets:`both`,type:`arcane`,delivery:`chain`,bounces:4,anim:`spin`})]}),n(`nexus`,`Nexus Spire`,`Main base. Trains Acolytes and stores resources.`,[400,0,75],[4,3],750,[],{shield:750,main:!0,provides:12,sight:10}),n(`pylon`,`Focus Pylon`,`Provides supply and a power field for buildings.`,[100,0,19],[2,2],300,[],{shield:300,provides:8,power:6.5}),n(`well`,`Ichor Well`,`Lets workers gather ichor. Build on an ichor well.`,[100,0,25],[4,2],450,[],{shield:450,extractor:!0}),n(`gate`,`Rift Gate`,`Calls ground warriors.`,[150,0,38],[4,3],500,[`nexus`],{shield:500}),n(`runeforge`,`Runeforge`,`Researches weapons, armor and shields. Unlocks Arc Lances.`,[150,0,25],[3,2],550,[`nexus`],{shield:550}),n(`lance`,`Arc Lance`,`Defense crystal. Hits ground and air, detects hidden units.`,[150,0,32],[2,2],100,[`runeforge`],{cls:`heavy`,shield:100,detector:!0,sight:9,weapons:[e(`Arc bolt`,20,.92,6.5,{targets:`both`,delivery:`projectile`,anim:`pulse`})]}),n(`core`,`Resonance Core`,`Unlocks Arcstriders and advanced structures.`,[200,0,38],[3,2],500,[`gate`],{shield:500}),n(`sanctum`,`Blade Sanctum`,`Trains Sworn Blade speed and Rift Step.`,[150,100,38],[3,2],450,[`core`],{shield:450}),n(`archive`,`Spirit Archive`,`Unlocks Stormcallers, Veilwalkers and Revenants.`,[150,200,38],[3,2],500,[`sanctum`],{shield:500}),n(`forgeworks`,`Construct Forge`,`Builds heavy constructs.`,[200,200,44],[3,2],500,[`core`],{shield:500}),n(`observatory`,`Observatory`,`Unlocks Wisp Eyes and the Prism Colossus.`,[50,100,19],[3,2],250,[`forgeworks`],{shield:250}),n(`astral`,`Astral Gate`,`Calls spirit ships.`,[150,150,44],[4,3],600,[`core`],{shield:600}),n(`beacon`,`Ancestor Beacon`,`Unlocks the Eidolon.`,[300,200,38],[3,2],500,[`astral`],{shield:500})],m=(e,t,n,r,i)=>({id:e,name:t,desc:n,target:r,energy:0,range:0,radius:0,power:0,duration:0,cooldown:0,...i}),h=[m(`siege`,`Anchor`,`Switch between driving and long-range siege.`,`none`,{duration:2.5,upgrade:`siege_drill`}),m(`burrow`,`Burrow`,`Hide underground, or surface.`,`none`,{duration:1,upgrade:`burrowing`}),m(`cloak`,`Cloak`,`Become invisible while energy lasts. Strength is energy per second.`,`none`,{energy:25,power:1.2,upgrade:`shadowweave`}),m(`stim`,`Battle hymn`,`Lose 10 health to move and attack faster. Strength is the percentage.`,`none`,{power:50,duration:10,upgrade:`hymnal`}),m(`heal`,`Heal`,`Automatically heals living allies. Strength is health per second.`,`none`,{range:2,power:8}),m(`snipe`,`Execute`,`A single shot at a living target, ignoring armor.`,`unit`,{energy:50,range:9,power:70}),m(`judgement`,`Judgement`,`Massive shot at one target.`,`unit`,{energy:150,range:10,power:260,upgrade:`judgement_core`}),m(`scan`,`Augury`,`Reveal an area and everything hidden in it.`,`point`,{energy:50,range:0,radius:8,duration:10,requires:`vault`}),m(`nullpulse`,`Null pulse`,`Drain shields and all energy in an area.`,`point`,{energy:100,range:8,radius:2.5,power:120}),m(`ensnare`,`Ensnare`,`Slow everything in an area by half and reveal it.`,`point`,{energy:75,range:9,radius:2.5,power:50,duration:14}),m(`miasma`,`Miasma`,`A cloud that poisons enemies inside it. Strength is damage per second.`,`point`,{energy:100,range:9,radius:2.5,power:9,duration:10}),m(`shroud`,`Grave shroud`,`Ground units inside cannot be hit by ranged attacks.`,`point`,{energy:100,range:9,radius:3,duration:25}),m(`devour`,`Devour`,`Eat one of your own units to gain 50 energy.`,`unit`,{range:1,power:50,cooldown:1}),m(`storm`,`Lightning storm`,`Heavy damage over time to everything in an area. Strength is total damage.`,`point`,{energy:75,range:9,radius:1.6,power:90,duration:3,upgrade:`storm_rite`}),m(`stasis`,`Stasis`,`Freeze units: they cannot act or be hurt.`,`point`,{energy:100,range:9,radius:2.5,duration:14,upgrade:`time_lock`})],g=(e,t,n,r,i,a,o,s,c,l={})=>({id:t,race:e,name:n,desc:r,at:i.split(`,`),shards:a[0],ichor:a[1],time:a[2],levels:1,requires:[],who:o.split(`,`),stat:s,amount:c,...l}),_=e=>({levels:3,requires2:[e]}),v=[g(`covenant`,`c_weapons`,`Consecrated munitions`,`Ground units deal more damage.`,`crypt`,[100,100,100],`ground`,`damage`,10,_(`engine`)),g(`covenant`,`c_armor`,`Reliquary plate`,`Ground units take less damage.`,`crypt`,[100,100,100],`ground`,`armor`,1,_(`engine`)),g(`covenant`,`c_air`,`Skyfire rites`,`Flyers deal more damage.`,`engine`,[125,125,110],`air`,`damage`,10,_(`engine`)),g(`covenant`,`long_barrel`,`Long barrels`,`Wardens gain 1 range.`,`vault`,[100,100,60],`warden`,`range`,1),g(`covenant`,`hymnal`,`Battle hymn`,`Wardens and Cinderguards can fight in a frenzy.`,`vault`,[100,100,50],`warden,cinderguard`,`unlock`,0),g(`covenant`,`siege_drill`,`Anchor drill`,`Bulwarks can anchor for siege.`,`foundry`,[150,150,50],`bulwark`,`unlock`,0),g(`covenant`,`nitro`,`Nitrous relics`,`Outriders move 30% faster.`,`foundry`,[100,100,60],`outrider`,`speed`,30),g(`covenant`,`shadowweave`,`Shadowweave`,`Duskblades and Gravehawks can cloak.`,`engine`,[150,150,60],`duskblade,gravehawk`,`unlock`,0),g(`covenant`,`judgement_core`,`Judgement core`,`The Basilica can fire its great cannon.`,`sanctorum`,[100,100,75],`basilica`,`unlock`,0),g(`skarn`,`s_melee`,`Rending claws`,`Close-combat broods deal more damage.`,`den`,[100,100,100],`ripper,burster,behemoth`,`damage`,12,_(`elder`)),g(`skarn`,`s_ranged`,`Hollow spines`,`Ranged ground broods deal more damage.`,`den`,[100,100,100],`spitter,maulworm,lurkfang`,`damage`,10,_(`elder`)),g(`skarn`,`s_armor`,`Layered chitin`,`Ground broods take less damage.`,`den`,[150,150,100],`ground`,`armor`,1,_(`elder`)),g(`skarn`,`s_air`,`Keening glands`,`Flyers deal more damage.`,`roost`,[125,125,100],`air`,`damage`,10,_(`throne`)),g(`skarn`,`ripper_speed`,`Quickened blood`,`Rippers move 35% faster.`,`pit`,[100,100,60],`ripper`,`speed`,35),g(`skarn`,`ripper_rage`,`Frenzy glands`,`Rippers attack 25% faster.`,`pit`,[200,200,60],`ripper`,`cooldown`,-25,{requires:[`throne`]}),g(`skarn`,`spitter_range`,`Pressure sacs`,`Spitters gain 1 range.`,`venom`,[150,150,60],`spitter`,`range`,1),g(`skarn`,`spitter_speed`,`Slick coils`,`Spitters move 25% faster.`,`venom`,[100,100,60],`spitter`,`speed`,25),g(`skarn`,`burrowing`,`Burrowing`,`Ground broods can hide underground.`,`den`,[100,100,50],`ground`,`unlock`,0),g(`skarn`,`drifter_speed`,`Venting sacs`,`Drifters move twice as fast.`,`elder,throne`,[150,150,75],`drifter`,`speed`,100),g(`aelyth`,`a_weapons`,`Stormforged edges`,`Ground units deal more damage.`,`runeforge`,[100,100,100],`ground`,`damage`,10,_(`archive`)),g(`aelyth`,`a_armor`,`Runed plate`,`Ground units take less damage.`,`runeforge`,[100,100,100],`ground`,`armor`,1,_(`archive`)),g(`aelyth`,`a_shield`,`Soul lattice`,`All units gain 10% shield.`,`runeforge`,[150,150,110],`all`,`shield`,10,_(`archive`)),g(`aelyth`,`a_air`,`Astral arrays`,`Flyers deal more damage.`,`core`,[125,125,110],`air`,`damage`,10,{levels:3,requires:[`astral`],requires2:[`beacon`]}),g(`aelyth`,`strider_range`,`Focused lenses`,`Arcstriders gain 1.5 range.`,`core`,[150,150,60],`strider`,`range`,1.5),g(`aelyth`,`sworn_speed`,`Winged oath`,`Sworn Blades move 35% faster.`,`sanctum`,[150,150,60],`sworn`,`speed`,35),g(`aelyth`,`rift_step`,`Rift Step`,`Rift Gates can place warriors in any power field.`,`sanctum`,[100,100,80],`gate`,`unlock`,0),g(`aelyth`,`storm_rite`,`Storm rite`,`Stormcallers can call lightning storms.`,`archive`,[200,200,70],`stormcaller`,`unlock`,0),g(`aelyth`,`time_lock`,`Time lock`,`Nullships can freeze units.`,`beacon,archive`,[150,150,70],`nullship`,`unlock`,0),g(`aelyth`,`prism_range`,`Extended prism`,`Prism Colossi gain 1.5 range.`,`observatory`,[150,150,70],`prism`,`range`,1.5)],y={startShards:50,startIchor:0,startWorkers:8,maxSupply:200,shardTrip:8,ichorTrip:6,shardTime:3.6,ichorTime:1.6,shardNode:1800,ichorNode:4e3,uphillPenalty:25,shieldRegen:2,shieldDelay:8,blightSpeed:20,energyRegen:.7,larvaTime:8,larvaMax:3,repairRate:18,addonTechShards:50,addonTechIchor:50,addonTwinShards:75,addonTwinIchor:50,addonTime:25,warpTime:4,nightmareBonus:30,matrix:{kinetic:{light:100,medium:100,heavy:100,structure:100},blast:{light:100,medium:75,heavy:50,structure:50},pierce:{light:50,medium:75,heavy:100,structure:100},venom:{light:100,medium:100,heavy:75,structure:50},arcane:{light:100,medium:100,heavy:100,structure:75}}};for(let e of f)e.kind===`unit`&&!e.fly&&!e.abilities.includes(`burrow`)&&e.abilities.unshift(`burrow`);var b={version:1,name:`Shipped balance`,rules:y,defs:[...r,...f,...p],abilities:h,upgrades:v},x={covenant:{name:`Iron Covenant`,main:`bastion`,worker:`servitor`,supply:`cell`,extractor:`siphon`,tagline:`Human faith, bolted to human steel.`,lore:`When Earth went dark, its last fleets welded their cathedrals to their warships and kept flying. They hold ground with siege guns, repair what breaks, and bury the rest with honors.`},skarn:{name:`Skarn`,main:`maw`,worker:`gnawer`,supply:`drifter`,extractor:`gland`,tagline:`One hunger wearing a million mouths.`,lore:`The Skarn fell from a dead star as spores. Their blight turns soil to flesh and flesh to brood. They win by numbers, venom and never giving you a quiet minute.`},aelyth:{name:`Aelyth`,main:`nexus`,worker:`acolyte`,supply:`pylon`,extractor:`well`,tagline:`They died long ago. They did not leave.`,lore:`An ancient people who stored their souls in lightning. Each warrior is a treasure behind a living shield, and each loss is felt by all. Few, bright, and terrible.`}},S={recruit:{name:`Recruit`,desc:`Slow to build and slow to attack. Good for a first game.`},soldier:{name:`Soldier`,desc:`Plays a steady game and attacks in waves.`},veteran:{name:`Veteran`,desc:`Expands, upgrades and uses abilities.`},warlord:{name:`Warlord`,desc:`Quick reactions, strong economy, full tech.`},nightmare:{name:`Nightmare`,desc:`A Warlord that also gathers 30% more. This one cheats.`}},C={recruit:{think:50,workers:22,bases:2,stage:2,prod:40,skill:0,wave:900},soldier:{think:28,workers:34,bases:3,stage:3,prod:65,skill:0,wave:800},veteran:{think:16,workers:48,bases:4,stage:3,prod:90,skill:1,wave:700},warlord:{think:9,workers:60,bases:5,stage:3,prod:100,skill:2,wave:650},nightmare:{think:9,workers:64,bases:5,stage:3,prod:100,skill:2,wave:650}},w=2,T={covenant:{rush:700,balanced:1400,tech:1400},skarn:{rush:1200,balanced:2300,tech:2100},aelyth:{rush:1200,balanced:1e3,tech:1e3}},E={recruit:{covenant:4,skarn:-8,aelyth:8},soldier:{covenant:20},warlord:{skarn:-10},nightmare:{aelyth:-20}},D={rush:600,balanced:300,tech:300},O={veteran:{rush:9,balanced:13,tech:17},warlord:{rush:24,balanced:24,tech:24},nightmare:{rush:60,balanced:60,tech:60}},k={covenant:{rush:[[[`warden`,8],[`chirurgeon`,1]],[[`warden`,8],[`cinderguard`,2],[`chirurgeon`,2],[`bulwark`,2]],[[`warden`,6],[`chirurgeon`,2],[`bulwark`,4],[`pallbearer`,2],[`basilica`,1]]],balanced:[[[`warden`,6],[`outrider`,1]],[[`warden`,6],[`chirurgeon`,2],[`bulwark`,3],[`pallbearer`,1]],[[`warden`,5],[`chirurgeon`,2],[`bulwark`,5],[`pallbearer`,3],[`duskblade`,1],[`censer`,.5],[`thunderhead`,.5],[`basilica`,1]]],tech:[[[`warden`,5],[`outrider`,2]],[[`warden`,4],[`bulwark`,3],[`pallbearer`,3],[`outrider`,1],[`chirurgeon`,1]],[[`bulwark`,4],[`pallbearer`,4],[`warden`,4],[`chirurgeon`,1],[`censer`,.5],[`thunderhead`,1.5],[`gravehawk`,1],[`basilica`,1.5]]]},skarn:{rush:[[[`ripper`,10]],[[`ripper`,9],[`spitter`,6],[`maulworm`,1.5],[`burster`,1]],[[`ripper`,8],[`spitter`,6],[`behemoth`,3],[`rotcaller`,.5]]],balanced:[[[`ripper`,8],[`maulworm`,1]],[[`ripper`,8],[`spitter`,5],[`maulworm`,2],[`shrieker`,1]],[[`ripper`,8],[`spitter`,6],[`behemoth`,3],[`shrieker`,1],[`lurkfang`,.7],[`broodmother`,.5]]],tech:[[[`ripper`,5],[`maulworm`,3]],[[`maulworm`,3],[`shrieker`,5],[`spitter`,4]],[[`shrieker`,3],[`spitter`,6],[`plaguewing`,3],[`behemoth`,2],[`broodmother`,.5]]]},aelyth:{rush:[[[`sworn`,5],[`strider`,2]],[[`sworn`,5],[`strider`,5],[`aegis`,1]],[[`sworn`,5],[`strider`,5],[`stormcaller`,1.5],[`prism`,1.5],[`revenant`,.7],[`skylance`,.7]]],balanced:[[[`sworn`,3],[`strider`,4]],[[`sworn`,4],[`strider`,6],[`aegis`,2],[`wisp`,.3]],[[`sworn`,5],[`strider`,5],[`aegis`,2],[`prism`,1.5],[`stormcaller`,1.5],[`revenant`,.5],[`eidolon`,.7],[`wisp`,.3]]],tech:[[[`sworn`,3],[`strider`,3]],[[`strider`,5],[`sworn`,4],[`aegis`,2]],[[`strider`,5],[`sworn`,4],[`prism`,2],[`skylance`,1],[`stormcaller`,1.5],[`nullship`,.4],[`eidolon`,1],[`veilwalker`,.3],[`wisp`,.3]]]}},A={covenant:[`warden`,`pallbearer`,`thunderhead`],skarn:[`spitter`,`shrieker`],aelyth:[`strider`,`skylance`]},j={covenant:[`siege_drill`,`long_barrel`,`hymnal`,`c_weapons`,`c_armor`,`judgement_core`,`c_air`,`shadowweave`],skarn:[`ripper_speed`,`s_ranged`,`spitter_range`,`s_armor`,`spitter_speed`,`s_melee`,`ripper_rage`,`s_air`],aelyth:[`strider_range`,`sworn_speed`,`a_weapons`,`a_armor`,`storm_rite`,`prism_range`,`rift_step`,`a_shield`,`time_lock`,`a_air`]},ee={covenant:[`muster`,`foundry`,`skydock`],skarn:[],aelyth:[`gate`,`forgeworks`,`astral`]},M=class{p;level;style;g;rng;out=[];S=0;I=0;U=0;attacking=!1;raid=!1;launch=0;waves=0;rally={x:0,y:0};quiet=0;failPlace={};scout=0;goal={x:0,y:0};home;drop=null;nextDrop=0;isles=!1;constructor(e,t,n,r){this.g=e,this.p=t,this.level=n,this.rng=new a(Math.imul(r,0x9e3779b1)>>>0);for(let e=0;e<5;e++)this.rng.int(9);let i=this.rng.int(10);if(this.style=i<3?`rush`:i<7?`balanced`:`tech`,n===`nightmare`){let n=e.setup.players[t].race;n===`skarn`?this.style=`rush`:n===`covenant`&&this.style===`rush`&&(this.style=`balanced`)}let o=e.map.starts[e.setup.players[t].start];this.home=e.bases.find(e=>u(e.x-o.x,e.y-o.y)<5);let s=[];for(let t of e.nav.components())t&&(s[t]=(s[t]??0)+1);this.isles=s.filter(e=>e>200).length>1}meets(e){let t=this.g.players[this.p].team;return this.g.players.some(n=>n.team!==t&&n.race===e)}think(){let e=this.g,t=C[this.level];if((e.tick+this.p*3)%t.think!==0)return[];this.out=[];let n=e.players[this.p],r=x[n.race];this.S=n.shards,this.I=n.ichor,this.U=n.used;let i=n.team,a=t=>e.data.defs[t.def],s=e.ents.filter(e=>!e.dead&&e.owner===this.p),c=s.filter(e=>a(e).worker),l=s.filter(e=>e.kind===`building`),d=l.filter(e=>a(e).main),f=d.filter(e=>e.done),p=s.filter(t=>t.kind===`unit`&&!a(t).worker&&!a(t).bay&&a(t).supply>0&&t.summon<=e.tick&&!this.drop?.squad.includes(t.id)&&!this.away(t)),m=e.ents.filter(t=>!t.dead&&t.owner>=0&&e.enemies(this.p,t.owner)&&e.visibleTo(i,t));for(let t of c)for(let n of t.orders)if(n.k===`build`){let t=e.data.byId[n.ref];this.S-=t.shards,this.I-=t.ichor}if(this.S=Math.max(0,this.S),this.I=Math.max(0,this.I),!c.length&&!n.making[e.data.byId[r.worker].idx]&&this.S<e.data.byId[r.worker].shards||!d.length&&!c.length)return p.length&&this.push(p,m,!0),this.out;let h=e.tick/1200,g=e.tick/20,_=e=>c.filter(t=>t.orders.some(t=>t.k===`build`&&t.ref===e)).length,v=t=>n.count[e.data.byId[t].idx]+n.making[e.data.byId[t].idx]+_(t),y=t=>n.count[e.data.byId[t].idx],b=f[0]??d[0]??c[0],S=t=>e.nodeEnts.filter(e=>!e.dead&&u(e.x-t.x,e.y-t.y)<11264),j=0;for(let e of f)j+=S(e).length*2;let M=l.filter(e=>a(e).extractor&&e.done);j+=M.length*w;let N=new Map;for(let e of c){let t=e.orders[0];t?.k===`gather`&&N.set(t.id,(N.get(t.id)??0)+1)}let te=c.filter(e=>!e.orders.length&&!e.target),ne=()=>{let t=te.shift();if(t)return t;let n,r=0;for(let t of c){let i=t.orders[0];if(i?.k!==`gather`||t.cargo||e.byId.get(i.id)?.kind!==`shards`)continue;let a=N.get(i.id)??0;a>r&&(r=a,n=t)}return n},re=this.I>600||this.I>250&&this.S<200?0:this.I>150&&this.S<this.I?1:w;for(let e of M){let t=c.filter(t=>t.orders[0]?.k===`gather`&&t.orders[0].id===e.id&&!t.cargo&&t.node!==e.id);for(let n=(N.get(e.id)??0)-re;n>0&&t.length;n--){let e=t.pop(),n=f.flatMap(S).sort((t,n)=>u(t.x-e.x,t.y-e.y)-u(n.x-e.x,n.y-e.y)||t.id-n.id)[0];n&&this.out.push({p:this.p,k:`order`,ids:[e.id],o:`gather`,id:n.id})}}for(let e of M){let t=N.get(e.id)??0;if(t<re&&c.length>7){let n=ne();n&&(this.out.push({p:this.p,k:`order`,ids:[n.id],o:`gather`,id:e.id}),N.set(e.id,t+1))}}for(let e of te){let t=null,n=1/0;for(let r of f)for(let i of S(r)){let r=u(i.x-e.x,i.y-e.y)+(N.get(i.id)??0)*12*o;r<n&&(n=r,t=i)}t&&(N.set(t.id,(N.get(t.id)??0)+1),this.out.push({p:this.p,k:`order`,ids:[e.id],o:`gather`,id:t.id}))}if(f.length>1&&e.tick%(t.think*4)<t.think){let t=null,n=null,r=0,i=0,a=e=>{let t=S(e),n=0;for(let e of t)n+=N.get(e.id)??0;return{c:n,n:t.length}};for(let e of f){let o=a(e),s=o.c-o.n*1.7,c=o.n*1.3-o.c;s>r&&(r=s,t=e),c>i&&(i=c,n=e)}if(t&&n&&t!==n){let i=S(n),a=c.filter(n=>n.orders[0]?.k===`gather`&&!n.cargo&&e.byId.get(n.orders[0].id)?.kind===`shards`&&u(n.x-t.x,n.y-t.y)<12288).slice(0,Math.min(6,Math.ceil(r)));for(let e of a){let t=i.reduce((e,t)=>(N.get(t.id)??0)<(N.get(e.id)??0)?t:e);N.set(t.id,(N.get(t.id)??0)+1),this.out.push({p:this.p,k:`order`,ids:[e.id],o:`gather`,id:t.id})}}}let P=null,ie=0;for(let e of m)e.kind===`unit`&&l.some(t=>u(t.x-e.x,t.y-e.y)<13312)&&(ie+=a(e).worker?10:a(e).shards+a(e).ichor,!P||u(e.x-b.x,e.y-b.y)<u(P.x-b.x,P.y-b.y))&&(P=e);let ae=p.reduce((e,t)=>e+Math.floor((a(t).shards+a(t).ichor)/a(t).count),0),oe=e.data.byId[r.supply],F=6+f.length*4+Math.floor(n.used/14),se=n.cap+(n.making[oe.idx]+_(r.supply))*oe.provides+d.filter(e=>!e.done).length*4,ce=!1;if(n.cap<e.data.r.maxSupply&&n.used+F>se&&(n.used>18||this.S>=oe.shards)&&(n.race===`skarn`?this.train(f,oe):this.build(r.supply,b,c)||(ce=this.S<oe.shards),this.S<oe.shards&&(ce=!0)),P&&ie>ae*1.4&&c.length>6&&t.skill>0&&u(P.x-b.x,P.y-b.y)<9216&&!a(P).fly&&p.length<4&&ie<500){let e=c.filter(e=>e.orders[0]?.k!==`attack`&&e.orders[0]?.k!==`construct`).slice(0,Math.min(10,2+Math.floor(ie/25))).map(e=>e.id);e.length&&this.out.push({p:this.p,k:`order`,ids:e,o:`attack`,id:P.id})}let I=Math.min(t.workers,j+(d.length>f.length?6:2)),le=c.length+n.making[e.data.byId[r.worker].idx],ue=e.data.byId[r.worker];if(!ce&&le<I){if(n.race===`skarn`){if(!(P||ae<(t.skill?200+h*h*(this.level===`nightmare`&&this.meets(`aelyth`)?44:O[this.level][this.style]):250+h*60)&&e.has(this.p,`pit`)&&le>14&&(t.skill||e.tick%3==0))||le<12)for(let e of f)e.larvae>0&&le<I&&this.train([e],ue)}else for(let e of f)e.prod.length<(t.skill?2:1)&&e.morph<0&&this.train([e],ue)}ce&&(this.S-=oe.shards);let de=this.style===`rush`||n.race===`skarn`&&this.level===`nightmare`,fe=Math.min(t.stage,h>(de?8.5:this.style===`tech`?6.5:7.5)&&f.length>1?3:h>(de?5:4.2)||f.length>1?2:1),pe=k[n.race][this.style][fe-1],me=0,he=0;for(let e of m)e.kind===`unit`&&a(e).supply&&(a(e).fly?me+=a(e).supply:he+=a(e).supply);let ge=pe.map(([e,t])=>[e,t]);if(me>7||me>3&&me*2>he)for(let e of A[n.race]){let t=ge.find(t=>t[0]===e);t?t[1]*=2:(e!==`thunderhead`||fe>2)&&ge.push([e,3])}let _e=this.style===`rush`?n.race===`aelyth`||n.race===`covenant`?290:330:de?330:n.race===`covenant`&&!t.skill?315:230,ve=d.length+_(r.main),ye=Math.min(t.bases,g<_e*(this.level===`recruit`?2:1)?1:2+Math.floor(Math.max(0,h-7)/4)),be=f.length>0&&j<c.length*.8;if((ve<ye||be&&ve<t.bases+2)&&!P&&!ce){let t=e.data.byId[r.main].shards;this.S>=t?this.expand(c):g>_e&&(this.S-=Math.min(this.S,ae>200+h*40||be||g>_e+150?t:Math.floor(t*.6)))}let xe=n.race===`covenant`?`muster`:n.race===`skarn`?`pit`:`gate`;if(!ce&&le>=(this.style===`rush`?10:11)&&!v(xe)&&(this.build(xe,b,c)||(this.S-=Math.min(this.S,e.data.byId[xe].shards))),v(xe)){let i=Math.min(f.length,fe>1?5:1);if(v(r.extractor)<i&&le>(this.style===`rush`?14:12)&&this.build(r.extractor,b,c),!P||ae>ie){let r=[];if(fe>1&&t.skill){let e=n.race===`covenant`?`crypt`:n.race===`skarn`?`den`:`runeforge`;v(e)||r.push(e)}for(let[e]of ge)this.missing(e,r,0);let i=0;for(let n of r){if(i>=(t.skill?2:1))break;let r=e.data.byId[n];if(v(n)>y(n))i++;else if(e.techOk(this.p,r)){if(i++,r.morphOf){let e=f.find(e=>a(e).id===r.morphOf&&e.morph<0&&!e.research);e&&this.afford(r.shards,r.ichor)?this.out.push({p:this.p,k:`evolve`,id:e.id,ref:n}):fe>1&&this.hold(r)}else!this.build(n,b,c)&&h>3&&this.hold(r)}}}let o=n.race===`skarn`?0:(this.style===`rush`?3:2)+ +(t.skill>1);g>140&&v(xe)<o&&this.S>150&&this.build(xe,b,c);let s=ee[n.race].filter(e=>y(e)>0);for(let n of s){let r=ge.filter(([t])=>e.data.byId[t].from.includes(n)).reduce((e,[,t])=>e+t,0),i=ge.reduce((e,[,t])=>e+t,0),o=Math.max(1,Math.round(f.length*(t.skill?4:2.6)*r/i)),s=l.filter(e=>a(e).id===n&&e.done).every(e=>e.prod.length>0||e.addonNext);r>0&&v(n)<o&&(s||this.S>500)&&this.S>200&&this.build(n,b,c)}if(n.race===`skarn`&&this.S>(this.level===`nightmare`?350:550)&&f.every(e=>e.larvae===0)&&ve<7&&!_(r.main)&&this.expand(c),n.race===`covenant`){for(let t of l)if(t.done&&a(t).addons&&!t.addon&&!t.addonNext&&!t.prod.length){let n=a(t).id,r=l.filter(e=>a(e).id===n),i=ge.some(([t])=>e.data.byId[t].tech&&e.data.byId[t].from.includes(n)),o=r.some(e=>e.addon===`tech`||e.addonNext===`tech`),s=i&&!o||n===`foundry`&&i?`tech`:`twin`,c=e.data.r;h>2.5&&this.afford(s===`tech`?c.addonTechShards:c.addonTwinShards,s===`tech`?c.addonTechIchor:c.addonTwinIchor)?this.out.push({p:this.p,k:`addon`,id:t.id,ref:s}):h>2.5&&s===`tech`&&(this.S-=Math.min(this.S,c.addonTechShards),this.I-=Math.min(this.I,c.addonTechIchor))}}if(t.skill>0&&h>4){let r=n.race===`covenant`?`spike`:n.race===`skarn`?`spore`:`lance`,i=e.data.byId[r];e.techOk(this.p,i)&&v(r)<f.length+(me>4?2:0)&&this.S>250&&this.build(r,f[v(r)%f.length],c);let a=n.race===`covenant`?`sentinel`:n.race===`skarn`?`barb`:`lance`;e.techOk(this.p,e.data.byId[a])&&v(a)<f.length*(t.skill+ +(h>7)+ +(h>11))&&this.S>260&&this.build(a,f[v(a)%f.length],c)}(ae>300||h>4)&&this.upgrades(l,ge)}if(t.skill&&!ce&&!P&&this.mayDrop(h,ae)&&this.buyShip(s,l),v(xe)&&!ce){let r=(t,r)=>(n.count[e.data.byId[t].idx]+n.making[e.data.byId[t].idx])*100/r,i=ge.filter(([t])=>{let r=e.data.byId[t];return e.techOk(this.p,r)&&!(r.weapons.length===0&&n.count[r.idx]+n.making[r.idx]>=(t===`chirurgeon`?8:3))}).sort((e,t)=>r(e[0],e[1])-r(t[0],t[1])||(e[0]<t[0]?-1:1));for(let a=0;a<6;a++){let o=!1;for(let[s]of i){let i=e.data.byId[s];if(this.rng.int(100)>=t.prod+(E[this.level]?.[n.race]??0))continue;let c=l.filter(t=>e.canTrain(t,i)&&(n.race===`skarn`?t.larvae>0:t.prod.length<(t.addon===`twin`?3:2)));if(c.length){if(this.afford(i.shards,i.ichor))this.train(c,i)&&(o=!0);else if(t.skill&&i.ichor>0&&(this.I>=i.ichor||i.supply>=8&&this.I>90&&f.length>1)&&!P){this.hold(i);break}else t.skill&&fe>2&&!a&&i.ichor>=100&&!P&&ae>2200&&r(s,1)<100&&this.I*3>=i.ichor&&(this.I=0)}}if(!o)break}if(n.ups.rift_step&&t.skill>1){for(let t of l)if(a(t).id===`gate`&&t.done&&t.warpCd<=e.tick&&!t.prod.length&&this.attacking){let n=e.data.byId.sworn,r=l.filter(e=>a(e).id===`pylon`&&e.done).sort((e,t)=>u(e.x-this.goal.x,e.y-this.goal.y)-u(t.x-this.goal.x,t.y-this.goal.y)||e.id-t.id)[0];r&&this.afford(n.shards,n.ichor)&&this.out.push({p:this.p,k:`warp`,ids:[t.id],ref:`sworn`,x:r.x+(this.rng.int(5)-2)*o,y:r.y+2*o})}}}let L={x:Math.floor(this.g.map.w*o/2),y:Math.floor(this.g.map.h*o/2)},Se=f.slice().sort((e,t)=>u(e.x-L.x,e.y-L.y)-u(t.x-L.x,t.y-L.y)||e.id-t.id)[0]??b;{let e=L.x-Se.x,t=L.y-Se.y,n=Math.max(1,u(e,t));this.rally={x:Se.x+Math.trunc(e*7*o/n),y:Se.y+Math.trunc(t*7*o/n)}}if(P&&(!this.attacking||ie>400)){let e=p.filter(e=>!this.engaged(e)&&u(e.x-P.x,e.y-P.y)>3072&&u(e.x-P.x,e.y-P.y)<46080);e.length&&this.out.push({p:this.p,k:`order`,ids:e.map(e=>e.id),o:`amove`,x:P.x,y:P.y})}else if(this.attacking)this.push(p,m);else{let r=this.waves===0&&t.skill>0&&!(this.level===`nightmare`&&n.race===`aelyth`&&this.meets(`covenant`)),i=r?this.style===`rush`?300:350:t.skill?(this.style===`rush`&&n.race!==`skarn`?Math.floor(t.wave*2.5):t.wave*3)+this.waves*700+Math.floor(h*200):(this.level===`recruit`&&n.race===`aelyth`?750:T[n.race][this.style]+(this.level===`soldier`&&n.race===`aelyth`?D[this.style]:0))+this.waves*1e3+Math.floor(h*130);if(g>(this.level===`recruit`?420:r?130:this.style===`rush`?200:270)&&(ae>i||n.used>e.data.r.maxSupply*.85))this.attacking=!0,this.raid=r,this.launch=ae,this.waves++,this.quiet=e.tick,this.push(p,m,!0);else{let e=p.filter(e=>!e.orders.length&&!e.target&&u(e.x-this.rally.x,e.y-this.rally.y)>7168&&!a(e).modeOf);e.length&&this.out.push({p:this.p,k:`order`,ids:e.map(e=>e.id),o:`amove`,x:this.rally.x,y:this.rally.y})}}if(n.race===`skarn`){let n=s.filter(e=>a(e).id===`drifter`&&!e.orders.length);if(n.length>1&&e.tick%(t.think*20)<t.think){let t=e.map.starts,r=e.bases[(this.scout++*3+this.p)%e.bases.length]??t[0];this.out.push({p:this.p,k:`order`,ids:[n[0].id],o:`move`,x:Math.floor((r.x*o+b.x*2)/3),y:Math.floor((r.y*o+b.y*2)/3)})}}else if(g>90&&this.scout===0&&t.skill>0&&c.length>9){this.scout=1;let t=ne();t&&e.map.starts.forEach((n,r)=>{r!==e.setup.players[this.p].start&&this.out.push({p:this.p,k:`order`,ids:[t.id],o:`move`,x:n.x*o,y:(n.y+4)*o,q:!0})})}return t.skill&&this.raidByAir(s,p,l,h,!!P,ae),this.abilities(s,m,l,t.skill),this.out}enemyMains(){let e=this.g;return[...e.memory[e.players[this.p].team].values()].filter(t=>e.enemies(this.p,t.owner)&&e.data.defs[t.def].main&&[...e.memory[e.players[this.p].team].values()].filter(n=>e.data.defs[n.def].weapons.length&&u(n.x-t.x,n.y-t.y)<11264).length<2)}mayDrop(e,t){return e>=7&&t>=1200&&this.g.tick>=this.nextDrop&&!this.drop&&this.enemyMains().length>0}buyShip(e,t){let n=this.g,r=n.players[this.p],i=n.data.defs.find(e=>e.bay>0&&e.race===r.race);!r.making[i.idx]&&!e.some(e=>e.def===i.idx)&&n.techOk(this.p,i)&&t.some(e=>n.canTrain(e,i))&&(this.S<i.shards||this.I<i.ichor?this.hold(i):this.train(t,i))}raidByAir(e,t,n,r,i,a){let s=this.g,c=e=>s.data.defs[e.def],l=s.players[this.p].team,d=(e,t,n,r,i=0,a=!1)=>{e.length&&this.out.push({p:this.p,k:`order`,ids:e,o:t,x:n,y:r,id:i,q:a})},f=this.drop;if(f){let t=e.find(e=>e.id===f.ship),n=e.filter(e=>f.squad.includes(e.id)),r=s.tick-f.t,a=()=>{this.drop=null,this.nextDrop=s.tick+3e3},p=e=>{f.step=e,f.t=s.tick};if(!t)return a();if(f.step===`load`){if((!n.length||r>500)&&(i||r>2400))return d([t.id],`unload`,t.x,t.y),a();if((!n.length||r>500)&&this.attacking&&s.tick-this.quiet>300){if(t.riders.length*2<f.squad.length)return d([t.id],`unload`,t.x,t.y),a();f.squad=t.riders.map(e=>e.id);let e=s.map.w*o,n=s.map.h*o,r=3*o,i=(e,t)=>e*2<t?r:t-r,c={x:i(t.x,e),y:i(f.y,n)},m={x:i(f.x,e),y:i(t.y,n)},h=e=>[...s.memory[l].values()].filter(t=>u(t.x-e.x,t.y-e.y)<25*o).length,g=h(c)<=h(m)?c:m;d([t.id],`move`,g.x,g.y),d([t.id],`unload`,f.x,f.y,0,!0),p(`fly`)}return}if(f.step===`fly`){t.riders.length&&!t.orders.length&&d([t.id],`unload`,this.rally.x,this.rally.y),t.riders.length||p(`fight`);return}if(f.step===`fight`){if(!n.length)return d([t.id],`move`,this.rally.x,this.rally.y),a();let e=n.filter(e=>e.orders[0]?.k!==`attack`),i=s.ents.filter(e=>!e.dead&&e.kind===`unit`&&c(e).worker&&s.enemies(this.p,e.owner)&&s.visibleTo(l,e)&&u(e.x-f.x,e.y-f.y)<14336).sort((e,t)=>u(e.x-n[0].x,e.y-n[0].y)-u(t.x-n[0].x,t.y-n[0].y)||e.id-t.id);e.forEach((e,t)=>{let n=i[t%Math.max(1,Math.min(3,i.length))];n&&d([e.id],`attack`,n.x,n.y,n.id)}),(r>600||!i.length&&r>160)&&(d(n.map(e=>e.id),`board`,0,0,t.id),p(`back`));return}(!n.length||r>300)&&(d([t.id],t.riders.length?`unload`:`move`,this.rally.x,this.rally.y),a());return}if(i||!this.mayDrop(r,a))return;let p=this.enemyMains().sort((e,t)=>u(t.x-this.goal.x,t.y-this.goal.y)-u(e.x-this.goal.x,e.y-this.goal.y)||e.id-t.id),m=e.find(e=>c(e).bay&&!e.orders.length&&!e.riders.length);if(!m)return;let h=s.room(m),g=t.filter(e=>s.portable(e)&&c(e).weapons.length&&!c(e).abilities.includes(`burrow`)&&!c(e).requires.includes(`womb`)&&e.stasis<=s.tick&&!e.modeT&&!e.burrowed&&!e.target&&u(e.x-m.x,e.y-m.y)<25600).sort((e,t)=>u(e.x-m.x,e.y-m.y)-u(t.x-m.x,t.y-m.y)||e.id-t.id).filter(e=>{let t=s.size(e);return t>h?!1:(h-=t,!0)});if(h>s.room(m)/4)return;let _=p[0],v=0,y=0,b=0;for(let e of s.nodeEnts)!e.dead&&u(e.x-_.x,e.y-_.y)<11264&&(v+=e.x,y+=e.y,b++);let x=b?Math.floor((v/b+_.x)/2):_.x,S=b?Math.floor((y/b+_.y)/2):_.y;this.drop={ship:m.id,squad:g.map(e=>e.id),step:`load`,x,y:S,t:s.tick},d(this.drop.squad,`board`,0,0,m.id)}away(e){if(!this.isles)return!1;let t=this.g,n=t.nav.components();return e.orders[0]?.k===`board`||!t.flying(e)&&!!this.home&&n[t.cell(e)]!==n[(this.home.y+4)*t.map.w+this.home.x+1]}engaged(e){let t=e.target?this.g.get(e.target):void 0;return!!t&&this.g.enemies(this.p,t.owner)}afford(e,t){return this.S>=e&&this.I>=t}hold(e){this.S-=Math.min(this.S,e.shards),this.I-=Math.min(this.I,e.ichor)}train(e,t){let n=this.g,r=n.players[this.p];if(this.S<t.shards||this.I<t.ichor||!n.techOk(this.p,t)||t.supply&&this.U+t.supply*t.count>r.cap)return!1;let i=e.filter(e=>n.canTrain(e,t)).sort((e,n)=>(t.race===`skarn`?n.larvae-e.larvae:e.prod.length-n.prod.length)||e.id-n.id)[0];return!i||t.race===`skarn`&&this.out.filter(e=>e.k===`train`&&e.ids[0]===i.id).length>=i.larvae?!1:(this.S-=t.shards,this.I-=t.ichor,this.U+=t.supply*t.count,this.out.push({p:this.p,k:`train`,ids:[i.id],ref:t.id}),!0)}missing(e,t,n){let r=this.g,i=r.data.byId[e];if(!i||n>8)return;let a=[...i.requires];i.kind===`unit`&&i.race!==`skarn`&&a.unshift(i.from[0]),i.morphOf&&a.unshift(i.morphOf);for(let e of a)e&&!r.has(this.p,e)&&!t.includes(e)&&(this.missing(e,t,n+1),t.includes(e)||t.push(e))}pickWorker(e,t,n){let r,i=1/0;for(let a of e){let e=a.orders[0];if(a.dead||e&&e.k!==`gather`||this.out.some(e=>e.k===`order`&&e.ids.includes(a.id)))continue;let s=u(a.x-t,a.y-n)+(a.cargo?3*o:0)+(e&&this.g.byId.get(e.id)?.kind===`building`?8*o:0);s<i&&(i=s,r=a)}return r}build(e,t,n){let r=this.g,i=r.data.byId[e];if(!r.techOk(this.p,i)||this.S<i.shards||this.I<i.ichor||(this.failPlace[e]??0)>r.tick)return!1;if(n.some(t=>t.orders.some(t=>t.k===`build`&&t.ref===e)))return!0;let a=i.extractor?this.wellSpot(i):this.place(i,t);if(!a)return this.failPlace[e]=r.tick+100,i.race===`aelyth`&&e!==`pylon`&&this.build(`pylon`,t,n),i.race===`skarn`&&e!==`node`&&r.techOk(this.p,r.data.byId.node)&&this.build(`node`,t,n),!1;let s=this.pickWorker(n,a.x*o,a.y*o);return s?(this.S-=i.shards,this.I-=i.ichor,this.out.push({p:this.p,k:`order`,ids:[s.id],o:`build`,x:a.x*o,y:a.y*o,ref:e}),!0):!1}wellSpot(e){let t=this.g,n=null,r=11*o,i=t.ents.filter(e=>!e.dead&&e.owner===this.p&&e.done&&t.data.defs[e.def].main);for(let a of t.wellEnts)if(!(a.amount<100)&&!t.canPlace(this.p,e,a.tx,a.ty))for(let e of i){let t=u(e.x-a.x,e.y-a.y);t<r&&(r=t,n={x:a.tx,y:a.ty})}return n}place(e,t){let n=this.g,r=n.map.w,i=n.ents.filter(e=>!e.dead&&e.owner===this.p&&e.kind===`building`&&n.data.defs[e.def].main),a=null,s=1/0,c=t.kind===`building`?[t,...i.filter(e=>e!==t)]:i;for(let t of c){let i=0,c=0,l=0;for(let e of n.nodeEnts)!e.dead&&u(e.x-t.x,e.y-t.y)<11264&&(i+=e.x,c+=e.y,l++);l&&(i=Math.floor(i/l),c=Math.floor(c/l));let d=l?u(t.x-i,t.y-c):0,f=Math.floor(t.x/o),p=Math.floor(t.y/o),m=e.power>0;for(let h=p-14;h<=p+14;h++)for(let p=f-15;p<=f+13;p++){if((p+h*3)%2)continue;let f=p*o+e.w*o/2,g=h*o+e.h*o/2,_=u(f-t.x,g-t.y);if(_<4096||_>15360||l&&u(f-i,g-c)<d+1024)continue;let v=!1;for(let t=h-1;t<=h+e.h&&!v;t++)for(let i=p-1;i<=p+e.w;i++){if(i<0||t<0||i>=r||t>=n.map.h){v=!0;break}let e=t*r+i;if(n.nav.block[e]||n.ter.ramp[e]){v=!0;break}}if(v)continue;let y=_+this.rng.int(o);if(m){let e=1/0;for(let t of n.ents)!t.dead&&t.owner===this.p&&t.kind===`building`&&n.data.defs[t.def].power&&(e=Math.min(e,u(t.x-f,t.y-g)));e<5120&&(y+=12*o),_<6144&&(y+=3*o)}y>=s||n.canPlace(this.p,e,p,h)||(s=y,a={x:p,y:h})}if(a)return a}return a}expand(e){let t=this.g,n=t.players[this.p],r=x[n.race].main,i=t.data.byId[r];if(this.S<i.shards||e.some(e=>e.orders.some(e=>e.k===`build`&&e.ref===r))||!this.home)return;let a=t.nav.field((this.home.y+3)*t.map.w+this.home.x+1),s=null,c=0x3fffffff;for(let e of t.bases){let r=(e.x+2)*o,i=(e.y+1)*o;if(t.ents.some(e=>!e.dead&&e.kind===`building`&&u(e.x-r,e.y-i)<7168&&(e.owner===this.p||t.team(e.owner)===n.team||t.visibleTo(n.team,e)))||[...t.memory[n.team].values()].some(e=>u(e.x-r,e.y-i)<14336)||e.shards.every(e=>t.nodeEnts[e].dead))continue;let l=a[(e.y+1)*t.map.w+e.x+1];l<c&&(c=l,s=e)}if(!s)return;let l=this.pickWorker(e,s.x*o,s.y*o);if(!l)return;let d=t.canPlace(this.p,i,s.x,s.y);d===`Unexplored ground`||d&&t.vis[n.team][(s.y+1)*t.map.w+s.x+1]===0?this.out.push({p:this.p,k:`order`,ids:[l.id],o:`move`,x:(s.x+2)*o,y:(s.y+1)*o}):d||(this.S-=i.shards,this.out.push({p:this.p,k:`order`,ids:[l.id],o:`build`,x:s.x*o,y:s.y*o,ref:r}))}upgrades(e,t){let n=this.g,r=n.players[this.p];for(let i of j[r.race]){let r=n.data.upById[i],a=n.upgradeState(this.p,i);if(a.max||!a.ok||n.inUse(this.p,i)||!r.who.some(e=>[`ground`,`all`].includes(e)||e===`air`&&t.some(([e])=>n.data.byId[e].fly&&n.data.byId[e].weapons.length)||e===`gate`||t.some(([t])=>t===e)))continue;let o=e.find(e=>e.done&&e.powered&&!e.research&&e.morph<0&&r.at.includes(n.data.defs[e.def].id)&&!this.out.some(t=>t.k===`research`&&t.id===e.id));o&&this.afford(a.cost.shards,a.cost.ichor)&&(this.S-=a.cost.shards,this.I-=a.cost.ichor,this.out.push({p:this.p,k:`research`,id:o.id,ref:i}))}}push(e,t,n=!1){let r=this.g,i=r.players[this.p],a=e=>r.data.defs[e.def],s=e.reduce((e,t)=>e+Math.floor((a(t).shards+a(t).ichor)/a(t).count),0);if(!e.length){this.attacking=!1;return}let c=0,l=0;for(let t of e)c+=t.x,l+=t.y;c=Math.floor(c/e.length),l=Math.floor(l/e.length);let d=e.slice().sort((e,t)=>u(e.x-c,e.y-l)-u(t.x-c,t.y-l)||e.id-t.id)[0],f=0;for(let e of t)e.kind===`unit`&&u(e.x-d.x,e.y-d.y)<14336?f+=Math.floor((a(e).shards+a(e).ichor)/a(e).count):e.kind===`building`&&a(e).weapons.length&&u(e.x-d.x,e.y-d.y)<12288&&(f+=150);let p=C[this.level].skill;if(!n&&(this.raid?f>s||s<this.launch*.5||r.tick-this.quiet>2e3:f>s*(p>0?1.05:1.6)&&s<this.launch*(p>0?.9:.75))){this.attacking=!1,this.out.push({p:this.p,k:`order`,ids:e.map(e=>e.id),o:`move`,x:this.rally.x,y:this.rally.y});return}let m=null,h=1/0;for(let e of r.memory[i.team].values())if(r.enemies(this.p,e.owner)){let t=u(e.x-d.x,e.y-d.y)-(r.data.defs[e.def].main?4*o:0);t<h&&(h=t,m=e)}if(!m){let e=[...r.map.starts.map(e=>({x:(e.x+2)*o,y:(e.y+1)*o,s:!0})),...r.bases.map(e=>({x:(e.x+2)*o,y:(e.y+1)*o,s:!1}))],t=r.seen[i.team],n=r.map.w;for(let a of e){if(r.vis[i.team][Math.floor(a.y/1024)*n+Math.floor(a.x/1024)])continue;let e=u(a.x-d.x,a.y-d.y)+(t[Math.floor(a.y/1024)*n+Math.floor(a.x/1024)]?120*o:0)+(a.s?0:60*o);e<h&&(h=e,m=a)}}m||={x:(4+this.rng.int(r.map.w-8))*o,y:(4+this.rng.int(r.map.h-8))*o},this.goal={x:m.x,y:m.y};let g=[],_=[],v=[],y=e.filter(e=>u(e.x-d.x,e.y-d.y)>11*o).length;for(let t of e){if(this.engaged(t)||a(t).modeOf||t.burrowed||t.modeT)continue;let n=u(t.x-d.x,t.y-d.y),i=t.orders[0];n>11264&&u(t.x-m.x,t.y-m.y)>u(d.x-m.x,d.y-m.y)?i&&i.k===`amove`||_.push(t.id):y*3>e.length&&C[this.level].skill>0&&r.tick-this.quiet<500?i&&n>5120&&v.push(t.id):(!i||i.k!==`amove`||u(i.x-m.x,i.y-m.y)>4096)&&g.push(t.id)}g.length&&this.out.push({p:this.p,k:`order`,ids:g,o:`amove`,x:m.x,y:m.y}),_.length&&this.out.push({p:this.p,k:`order`,ids:_,o:`amove`,x:d.x,y:d.y}),v.length&&this.out.push({p:this.p,k:`order`,ids:v,o:`amove`,x:d.x,y:d.y})}abilities(e,t,n,r){let i=this.g,a=e=>i.data.defs[e.def],s=i.data.ab,c=(e,t,n=0,r=0,i=0)=>this.out.push({p:this.p,k:`order`,ids:[e.id],o:`cast`,x:n,y:r,id:i,ref:t}),l=t.filter(e=>e.kind===`unit`&&!a(e).worker&&e.stasis<=i.tick),d=t.filter(e=>!i.flying(e)),f=(e,t,n,r,i)=>{let o=null,s=r-1;for(let r of i){if(u(r.x-e.x,r.y-e.y)>t+2048)continue;let c=0;for(let e of i)u(e.x-r.x,e.y-r.y)<=n&&(c+=a(e).supply>2?2:1);c>s&&(s=c,o=r)}return o},p=(e,t,n)=>n.some(n=>i.gap(e,n)<t),m=0;for(let t of e){if(t.kind!==`unit`||t.modeT||t.stasis>i.tick||t.summon>i.tick||m>3)continue;let n=a(t).id;if(n===`bulwark`&&i.canUse(t,`siege`)&&d.some(e=>{let n=i.gap(t,e);return n<11264&&n>3072}))c(t,`siege`);else if(n===`bulwark_siege`&&!p(t,13312,d))c(t,`siege`);else if(n===`lurkfang`){let e=p(t,5*o,d),n=!p(t,8*o,d);(e&&!t.burrowed||n&&t.burrowed)&&c(t,`burrow`)}if(!r||((n===`warden`||n===`cinderguard`)&&i.canUse(t,`stim`)&&t.stim<=i.tick&&t.hp*10>i.D(t).hp*6&&p(t,5120,l)&&c(t,`stim`),t.abCd>i.tick||t.orders[0]?.k===`cast`))continue;let h=e=>i.canUse(t,e)&&t.energy>=s[e].energy;if(n===`stormcaller`&&h(`storm`)){let e=f(t,s.storm.range,s.storm.radius,3,l);e&&!i.zones.some(t=>t.k===`storm`&&u(t.x-e.x,t.y-e.y)<2048)&&(c(t,`storm`,e.x,e.y),m++)}if(n===`broodmother`){let e=h(`miasma`)?f(t,s.miasma.range,s.miasma.radius,4,l):null;if(e&&!i.zones.some(t=>t.k===`miasma`&&u(t.x-e.x,t.y-e.y)<3072))c(t,`miasma`,e.x,e.y),m++;else if(h(`ensnare`)){let e=f(t,s.ensnare.range,s.ensnare.radius,4,l.filter(e=>e.slow<=i.tick));e&&(c(t,`ensnare`,e.x,e.y),m++)}}if(n===`rotcaller`&&h(`shroud`)){let n=f(t,s.shroud.range,s.shroud.radius,5,e.filter(e=>e.kind===`unit`&&!a(e).fly&&this.engaged(e)));n&&!i.zones.some(e=>e.k===`shroud`&&u(e.x-n.x,e.y-n.y)<4096)&&(c(t,`shroud`,n.x,n.y),m++)}if(n===`censer`&&h(`nullpulse`)){let e=f(t,s.nullpulse.range,s.nullpulse.radius,3,l.filter(e=>e.shield>3e3||e.energy>7500));e&&(c(t,`nullpulse`,e.x,e.y),m++)}if(n===`nullship`&&h(`stasis`)){let e=f(t,s.stasis.range,s.stasis.radius,5,l);e&&(c(t,`stasis`,e.x,e.y),m++)}if(n===`duskblade`&&h(`snipe`)){let e=l.find(e=>a(e).bio&&e.hp>4e3&&i.gap(t,e)<s.snipe.range);e&&c(t,`snipe`,e.x,e.y,e.id)}if(n===`basilica`&&h(`judgement`)){let e=l.filter(e=>e.hp>15e3&&i.gap(t,e)<s.judgement.range+2048).sort((e,t)=>t.hp-e.hp||e.id-t.id)[0];e&&c(t,`judgement`,e.x,e.y,e.id)}(n===`duskblade`||n===`gravehawk`)&&i.canUse(t,`cloak`)&&!t.cloak&&t.energy>6e3&&p(t,9216,l)&&c(t,`cloak`)}if(r){let r=e.find(e=>i.tick-e.lastHit<30&&!t.some(t=>u(t.x-e.x,t.y-e.y)<9216));if(r){let e=n.find(e=>i.canUse(e,`scan`)&&e.done&&e.energy>=s.scan.energy);e&&!i.zones.some(e=>e.k===`scan`&&u(e.x-r.x,e.y-r.y)<6144)&&this.out.push({p:this.p,k:`order`,ids:[e.id],o:`cast`,x:r.x,y:r.y,ref:`scan`})}}if(r&&i.players[this.p].race===`covenant`){let t=n.find(e=>e.done&&e.hp*10<i.D(e).hp*7&&i.tick-e.lastHit>60);if(t&&!e.some(e=>e.orders[0]?.k===`repair`)){let n=this.pickWorker(e.filter(e=>a(e).worker),t.x,t.y);n&&this.out.push({p:this.p,k:`order`,ids:[n.id],o:`repair`,id:t.id})}let r=n.find(t=>!t.done&&!e.some(e=>e.orders.some(e=>e.k===`construct`&&e.id===t.id)));if(r){let t=this.pickWorker(e.filter(e=>a(e).worker),r.x,r.y);t&&this.out.push({p:this.p,k:`order`,ids:[t.id],o:`repair`,id:r.id})}}}},N=[1,0,-1,0,1,-1,-1,1],te=[0,1,0,-1,1,1,-1,-1],ne=0x3fffffff,re=class{w;h;base;block;version=1;fields=new Map;comp;compV=0;step;off;buckets=Array.from({length:16},()=>[]);constructor(e,t,n){this.w=e,this.h=t,this.base=n,this.block=new Uint8Array(e*t),this.comp=new Int32Array(e*t),this.step=new Uint8Array(e*t),this.off=Int32Array.from(N,(t,n)=>t+te[n]*e),this.links(0,0,e-1,t-1)}links(e,t,n,r){for(let i=Math.max(0,t);i<=Math.min(this.h-1,r);i++)for(let t=Math.max(0,e);t<=Math.min(this.w-1,n);t++){let e=0;for(let n=0;n<8;n++)this.open(t+N[n],i+te[n])&&(n<4||this.open(t,i+te[n])&&this.open(t+N[n],i))&&(e|=1<<n);this.step[i*this.w+t]=e}}open(e,t){if(e<0||t<0||e>=this.w||t>=this.h)return!1;let n=t*this.w+e;return this.base[n]===1&&this.block[n]===0}setBlock(e,t){for(let n=e.y;n<e.y+e.h;n++)for(let r=e.x;r<e.x+e.w;r++)r>=0&&n>=0&&r<this.w&&n<this.h&&(this.block[n*this.w+r]=+!!t);this.links(e.x-1,e.y-1,e.x+e.w,e.y+e.h),this.version++}components(){if(this.compV===this.version)return this.comp;this.compV=this.version;let e=this.comp;e.fill(0);let t=new Int32Array(this.w*this.h),n=0;for(let r=0;r<e.length;r++){if(e[r]||!this.base[r]||this.block[r])continue;n++;let i=0,a=0;for(t[a++]=r,e[r]=n;i<a;){let r=t[i++],o=r%this.w,s=(r-o)/this.w;for(let r=0;r<4;r++){let i=o+N[r],c=s+te[r];if(this.open(i,c)){let r=c*this.w+i;e[r]||(e[r]=n,t[a++]=r)}}}}return e}nearest(e,t,n=-1){let r=this.components(),i=n>=0?r[n]:0,a=-1,o=ne,s=Math.max(this.w,this.h);for(let n=0;n<=s&&!(a>=0&&n*n>o);n++)for(let s=t-n;s<=t+n;s++){let c=s===t-n||s===t+n;for(let l=e-n;l<=e+n;l+=c||n===0?1:2*n){if(!this.open(l,s))continue;let n=s*this.w+l;if(i&&r[n]!==i)continue;let c=(l-e)*(l-e)+(s-t)*(s-t);c<o&&(o=c,a=n)}}return a}field(e,t){let n=t?`r${t.x},${t.y},${t.w},${t.h}`:`c`+e,r=this.fields.get(n);if(r&&r.v===this.version)return this.fields.delete(n),this.fields.set(n,r),r.d;let i=this.w,a=r?r.d:new Int32Array(i*this.h);a.fill(ne);let{buckets:o,step:s,off:c}=this,l=0,u=e=>{a[e]!==0&&(a[e]=0,o[0].push(e),l++)};if(t)for(let e=t.y-1;e<=t.y+t.h;e++)for(let n=t.x-1;n<=t.x+t.w;n++)this.open(n,e)&&u(e*i+n);else e>=0&&u(e);for(let e=0;l>0;e++){let t=o[e&15];for(let n=0;n<t.length;n++){let r=t[n];if(l--,a[r]===e)for(let t=s[r],n=0;t;t>>=1,n++){if(!(t&1))continue;let i=r+c[n],s=e+(n>3?14:10);s<a[i]&&(a[i]=s,o[s&15].push(i),l++)}}t.length=0}return this.fields.delete(n),this.fields.set(n,{v:this.version,d:a}),this.fields.size>160&&this.fields.delete(this.fields.keys().next().value),a}clear(e,t,n,r,i){let a=n-e,s=r-t,c=Math.floor(Math.max(Math.abs(a),Math.abs(s))/300)+1,l=Math.floor(e/o),u=Math.floor(t/o),d=(e,t)=>this.open(e,t)||i!==void 0&&e>=i.x&&t>=i.y&&e<i.x+i.w&&t<i.y+i.h;for(let n=1;n<=c;n++){let r=Math.floor((e+Math.trunc(a*n/c))/o),i=Math.floor((t+Math.trunc(s*n/c))/o);if(r!==l||i!==u){if(!d(r,i)||r!==l&&i!==u&&(!d(r,u)||!d(l,i)))return!1;l=r,u=i}}return!0}waypoint(e,t,n,r){let i=this.w,a=Math.floor(t/o)*i+Math.floor(e/o);if(n[a]===0)return a;let s=-1;for(let c=1;c<=r;c++){let l=-1,u=n[a];for(let e=this.step[a],t=0;e;e>>=1,t++)if(e&1){let e=a+this.off[t];n[e]<u&&(u=n[e],l=e)}if(l<0)break;if(a=l,c===1||c===r||c%3==0||n[a]===0){let n=a%i*o+o/2,r=Math.floor(a/i)*o+o/2;if(c===1||this.clear(e,t,n,r))s=a;else break}if(n[a]===0)break}return s}},P={necropolis:`Neon Necropolis`,blightmire:`Blightmire`,reliquary:`Shattered Reliquary`,forge:`Cinder Forge`};function ie(e){let t=e.w*e.h,n={w:e.w,h:e.h,walk:new Uint8Array(t),build:new Uint8Array(t),height:new Uint8Array(t),ramp:new Uint8Array(t),hazard:new Uint8Array(t),wall:new Uint8Array(t)};for(let r=0;r<t;r++){n.height[r]=e.height.charCodeAt(r)-48;let t=e.flags[r];n.ramp[r]=+(t===`r`),n.hazard[r]=+(t===`~`),n.wall[r]=+(t===`#`)}for(let t=0;t<e.h;t++)for(let r=0;r<e.w;r++){let i=t*e.w+r,a=!n.hazard[i]&&!n.wall[i]&&r>0&&t>0&&r<e.w-1&&t<e.h-1;if(a&&!n.ramp[i])for(let o=-1;o<=1&&a;o++)for(let s=-1;s<=1;s++){let c=(t+o)*e.w+r+s;if(!n.ramp[c]&&n.height[c]<n.height[i]){a=!1;break}}n.walk[i]=+!!a,n.build[i]=a&&!n.ramp[i]&&e.flags[i]!==`x`?1:0}return n}function ae(e,t){let n=[...e.shards.map((e,t)=>({x:e.x+1,y:e.y,i:t,s:!0})),...e.wells.map((e,t)=>({x:e.x+2,y:e.y+1,i:t,s:!1}))],r=new Uint8Array(n.length),i=[];for(let a=0;a<n.length;a++){if(r[a])continue;let o=[a];r[a]=1;for(let e=0;e<o.length;e++)for(let t=0;t<n.length;t++)!r[t]&&u(n[t].x-n[o[e]].x,n[t].y-n[o[e]].y)<=8&&(r[t]=1,o.push(t));if(o.length<3)continue;let s=0,c=0;for(let e of o)s+=n[e].x,c+=n[e].y;let l=Math.floor(s/o.length),d=Math.floor(c/o.length),f=null,p=1e9;for(let r=d-11;r<=d+11;r++)for(let i=l-12;i<=l+10;i++){if(!oe(e,t,i,r))continue;let a=0;for(let e of o)a+=u((n[e].x-i-2)*16,(n[e].y*2-r*2-3)*8)*(n[e].s?1:2);a<p&&(p=a,f={x:i,y:r})}f&&i.push({...f,shards:o.filter(e=>n[e].s).map(e=>n[e].i),wells:o.filter(e=>!n[e].s).map(e=>n[e].i)})}return i}function oe(e,t,n,r){for(let i=0;i<3;i++)for(let a=0;a<4;a++)if(n+a<0||r+i<0||n+a>=e.w||r+i>=e.h||!t.build[(r+i)*e.w+n+a])return!1;for(let t of e.shards)if(n<t.x+5&&n+4>t.x-3&&r<t.y+4&&r+3>t.y-3)return!1;for(let t of e.wells)if(n<t.x+7&&n+4>t.x-3&&r<t.y+5&&r+3>t.y-3)return!1;return!0}function F(e){let t=[],n=e=>t.push({level:`error`,text:e}),r=e=>t.push({level:`warning`,text:e});if(!e||typeof e!=`object`)return[{level:`error`,text:`This is not a map file.`}];let i=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;if((typeof e.name!=`string`||!e.name.trim()||e.name.length>40)&&n(`Give the map a name of up to 40 characters.`),(typeof e.author!=`string`||e.author.length>40)&&n(`Author must be up to 40 characters.`),Object.hasOwn(P,e.world)||n(`Choose a world.`),!i(e.w,48,160)||!i(e.h,48,160))return n(`Map size must be 48 to 160 cells each way.`),t;typeof e.height==`string`&&e.height.length===e.w*e.h&&/^[0-2]*$/.test(e.height)||n(`Height data is damaged.`),typeof e.flags==`string`&&e.flags.length===e.w*e.h&&/^[.#rx~]*$/.test(e.flags)||n(`Terrain data is damaged.`);let a=(t,n,r,a)=>Array.isArray(t)&&t.length<=n&&t.every(t=>t&&i(t.x,0,e.w-r)&&i(t.y,0,e.h-a));if(a(e.starts,4,4,3)||n(`Start positions are off the map.`),a(e.shards,200,2,1)||n(`Shard nodes are off the map.`),a(e.wells,40,4,2)||n(`Ichor wells are off the map.`),t.length)return t;if(e.starts.length<2)return n(`Place at least 2 start positions.`),t;let o=ie(e),s=new re(e.w,e.h,o.walk),c=new Uint8Array(e.w*e.h),l=(t,r,i,a)=>{let s=!1;for(let n=t.y;n<t.y+i;n++)for(let i=t.x;i<t.x+r;i++){let t=n*e.w+i;(!o.walk[t]||c[t])&&(s=!0),c[t]=1}s&&n(`${a} at ${t.x}, ${t.y} overlaps something or sits on a cliff.`)};for(let t of e.shards)l(t,2,1,`Shard node`),s.setBlock({...t,w:2,h:1},!0);for(let t of e.wells)l(t,4,2,`Ichor well`),s.setBlock({...t,w:4,h:2},!0);let d=s.components(),f=t=>d[(t.y+1)*e.w+t.x+1],p=f(e.starts[0]),m=[];e.starts.forEach((t,i)=>{oe(e,o,t.x,t.y)||n(`Start ${i+1} needs flat ground, at least 3 cells from resources.`),f(t)===p&&p||n(`Start ${i+1} cannot be reached on foot from start 1.`),m.push(e.shards.filter(e=>u(e.x-t.x-1,e.y-t.y-1)<=11).length),e.wells.some(e=>u(e.x-t.x,e.y-t.y)<=12)||r(`Start ${i+1} has no ichor well nearby.`)}),m.some(e=>e<5)&&n(`Every start needs at least 5 shard nodes within 11 cells.`),new Set(m).size>1&&r(`Starts have different shard counts: ${m.join(`, `)}.`);let h=ae(e,o);h.length<e.starts.length*2&&r(`There are fewer than two bases per player, so games may stall.`);let g=e.starts.map(t=>{let n=s.field((t.y+1)*e.w+t.x+1);return h.filter(e=>e.x!==t.x||e.y!==t.y).reduce((t,r)=>Math.min(t,n[(r.y+1)*e.w+r.x+1]),1e9)});return Math.max(...g)>Math.min(...g)*1.15&&r(`Some starts are much closer to their second base than others.`),t}var se=class{m;ht;fl;quad;mirror=!0;constructor(e,t,n,r,i,a=0){this.m={name:e,author:`Umbral Dominion`,world:t,w:n,h:r,height:``,flags:``,starts:[],shards:[],wells:[]},this.quad=i,this.ht=new Uint8Array(n*r).fill(a),this.fl=Array(n*r).fill(`.`)}each(e,t,n){let{w:r,h:i}=this.m;e<0||t<0||e>=r||t>=i||(n(t*r+e),this.mirror&&(n((i-1-t)*r+r-1-e),this.quad&&(n(t*r+r-1-e),n((i-1-t)*r+e))))}pts(e,t,n,r){let{w:i,h:a}=this.m;if(!this.mirror)return[{x:e,y:t}];let o=[{x:e,y:t},{x:i-e-n,y:a-t-r}];return this.quad&&o.push({x:i-e-n,y:t},{x:e,y:a-t-r}),o}area(e,t,n,r,i,a){for(let o=0;o<r;o++)for(let s=0;s<n;s++)Math.min(s,n-1-s)+Math.min(o,r-1-o)>=i&&this.each(e+s,t+o,a);return this}level(e,t,n,r,i,a=3){return this.area(e,t,n,r,a,e=>{this.ht[e]=i})}flag(e,t,n,r,i,a=1){return this.area(e,t,n,r,a,e=>{this.fl[e]=i})}ramp(e,t,n,r){return this.flag(e,t,n,r,`r`,0)}base(e,t,n,r,i=!1,a=8){let o=[],s=[3,1,0,0,0,0,1,3];for(let r=0;r<a;r++){let i=s[Math.floor(r*8/a)];n===`W`&&o.push({x:e-8+i,y:t-3+r+ +(r>3)}),n===`E`&&o.push({x:e+10-i,y:t-3+r+ +(r>3)}),n===`N`&&o.push({x:e-6+r*2,y:t-6+(i>1?2:i)}),n===`S`&&o.push({x:e-6+r*2,y:t+8-(i>1?2:i)})}let c=r===`N`?{x:e,y:t-6}:r===`S`?{x:e,y:t+7}:r===`W`?{x:e-8,y:t}:{x:e+8,y:t};i&&this.m.starts.push(...this.pts(e,t,4,3));for(let e of o)this.m.shards.push(...this.pts(e.x,e.y,2,1));return this.m.wells.push(...this.pts(c.x,c.y,4,2)),this}scatter(e,t,n=`#`){let r=e,{w:a,h:o}=this.m,s=[...this.m.starts,...this.m.shards,...this.m.wells];for(let e=0;e<t;e++){r=i(r);let e=3+(r>>>9)%(a-8);r=i(r);let t=3+(r>>>9)%(o-8);r=i(r);let c=2+(r>>>9)%3;if(s.some(n=>u(n.x-e,n.y-t)<13))continue;let l=!1;for(let n=-4;n<c+4;n++)for(let r=-4;r<c+4;r++){let i=(t+n)*a+e+r;(this.fl[i]!==`.`||this.ht[i]!==this.ht[t*a+e])&&(l=!0)}l||this.flag(e,t,c,c,n,+(c>2))}return this}done(){return this.m.height=Array.from(this.ht).join(``),this.m.flags=this.fl.join(``),this.m}},ce=function(){let e=[],t=(t,n,r,i,a)=>{let o=new se(t,n,96,96,!1);o.level(0,0,31,29,2,5).level(0,34,26,26,1,4).ramp(12,26,6,11),o.base(13,11,`W`,`N`,!0).base(11,45,`W`,`S`),o.ramp(23,44,6,7),a?o.level(38,0,28,20,1,3).ramp(48,17,7,6).base(49,8,`N`,`E`,!1,7):o.level(66,0,30,24,1,4).ramp(63,9,6,7).base(79,9,`E`,`N`,!1,7),o.base(37,32,`N`,`W`,!1,6),r(o),o.scatter(i,60),e.push(o.done())};t(`Gravelight Row`,`necropolis`,e=>e.flag(43,45,10,6,`#`,2),11,!1),t(`Weeping Fen`,`blightmire`,e=>e.flag(28,58,11,9,`~`,3).flag(50,26,5,8,`~`,2),23,!0),t(`Broken Halo`,`reliquary`,e=>e.flag(34,6,9,14,`~`,3).flag(45,40,6,16,`~`,2),37,!1),t(`Furnace Throat`,`forge`,e=>e.flag(32,20,5,6,`~`,2).flag(40,46,16,4,`~`,1),53,!0);let n=(t,n,r,i,a)=>{let o=new se(t,n,128,128,!0);o.level(0,0,31,29,2,5).level(0,34,26,26,1,4).ramp(12,26,6,11).base(13,11,`W`,`N`,!0).base(11,45,`W`,`S`).ramp(23,44,6,7),a?o.level(36,0,24,20,1,3).ramp(44,17,7,6).base(46,9,`N`,`E`,!1,6):o.base(42,10,`N`,`E`,!1,7),o.base(40,38,`W`,`N`,!1,6),r(o),o.scatter(i,90),e.push(o.done())};return n(`Cathedral Circuit`,`necropolis`,e=>e.flag(56,56,8,8,`#`,3),71,!0),n(`Mother of Rot`,`blightmire`,e=>e.flag(54,50,10,6,`~`,2).flag(34,58,8,6,`~`,1),83,!1),n(`Orrery of Glass`,`reliquary`,e=>e.flag(52,58,6,6,`~`,1).flag(58,30,6,12,`~`,2),97,!0),n(`Anvil of Ash`,`forge`,e=>e.level(52,52,12,12,1,0).ramp(49,58,6,6).ramp(58,49,6,6).flag(32,26,4,10,`~`,1),101,!1),e}(),I=(e,t,n,r,i,a,o)=>({key:e,label:t,group:n,type:`num`,min:r,max:i,step:a,only:o}),le=(e,t,n,r)=>({key:e,label:t,group:n,type:`enum`,min:0,max:0,step:0,options:r}),ue=(e,t,n,r)=>({key:e,label:t,group:n,type:`bool`,min:0,max:0,step:0,only:r}),de=[`kinetic`,`blast`,`pierce`,`venom`,`arcane`],fe=[`light`,`medium`,`heavy`,`structure`],pe=[I(`shards`,`Shards`,`Cost`,0,1e3,5),I(`ichor`,`Ichor`,`Cost`,0,1e3,5),I(`time`,`Build time (seconds)`,`Cost`,1,200,1),I(`supply`,`Supply used`,`Cost`,0,12,.5,`unit`),I(`provides`,`Supply provided`,`Cost`,0,30,1),I(`count`,`Units per order`,`Cost`,1,4,1,`unit`),I(`hp`,`Health`,`Defense`,5,3e3,5),I(`shield`,`Shield`,`Defense`,0,1500,5),I(`armor`,`Armor`,`Defense`,0,10,1),le(`cls`,`Armor class`,`Defense`,fe),I(`regen`,`Healing per second`,`Defense`,0,10,.1),ue(`cloaked`,`Always cloaked`,`Defense`,`unit`),I(`speed`,`Move speed (tiles/second)`,`Movement`,0,10,.1,`unit`),I(`radius`,`Collision size (tiles)`,`Movement`,.15,1.2,.05,`unit`),ue(`fly`,`Flies`,`Movement`,`unit`),I(`bay`,`Carries ground units (supply)`,`Movement`,0,24,1,`unit`),I(`sight`,`Sight (tiles)`,`Senses`,1,14,.5),ue(`detector`,`Detects hidden units`,`Senses`),I(`energy`,`Maximum energy`,`Senses`,0,300,10),I(`power`,`Power field radius`,`Territory`,0,14,.5,`building`),I(`blight`,`Blight radius`,`Territory`,0,16,.5,`building`)],me=[I(`damage`,`Damage per hit`,`Damage`,0,400,1),I(`hits`,`Hits per attack`,`Damage`,1,8,1),le(`type`,`Damage type`,`Damage`,de),I(`cooldown`,`Seconds between attacks`,`Damage`,.1,8,.05),I(`range`,`Range (tiles)`,`Reach`,.1,16,.1),I(`minRange`,`Minimum range`,`Reach`,0,6,.5),le(`targets`,`Can hit`,`Reach`,[`ground`,`air`,`both`]),le(`delivery`,`Attack style`,`Delivery`,[`melee`,`instant`,`projectile`,`beam`,`chain`,`line`,`suicide`]),I(`projSpeed`,`Projectile speed`,`Delivery`,2,40,1),I(`splash`,`Splash radius`,`Delivery`,0,5,.1),I(`bounces`,`Extra targets (chain)`,`Delivery`,0,8,1),I(`poison`,`Poison per second`,`Delivery`,0,30,.5),I(`poisonTime`,`Poison seconds`,`Delivery`,0,20,.5),le(`anim`,`Attack animation`,`Animation`,[`recoil`,`lunge`,`slash`,`slam`,`pulse`,`spin`]),I(`animSpeed`,`Animation speed`,`Animation`,.3,3,.1)],he=[I(`scale`,`Overall size`,`Design`,.5,2,.05),I(`bulk`,`Bulk`,`Design`,.6,1.6,.05),I(`height`,`Height`,`Design`,.6,1.6,.05),I(`spikes`,`Spikes and ornaments`,`Design`,0,2,.1),I(`glow`,`Glow strength`,`Design`,0,3,.1),I(`hue`,`Colour shift (degrees)`,`Design`,-180,180,5),I(`tint`,`Brightness`,`Design`,.5,1.6,.05)],ge=[I(`energy`,`Energy cost`,`Ability`,0,250,5),I(`range`,`Cast range (tiles)`,`Ability`,0,20,.5),I(`radius`,`Effect radius (tiles)`,`Ability`,0,12,.5),I(`power`,`Strength`,`Ability`,0,500,.1),I(`duration`,`Duration (seconds)`,`Ability`,0,60,.5),I(`cooldown`,`Cooldown (seconds)`,`Ability`,0,60,.5)],_e=[I(`shards`,`Shards`,`Upgrade`,0,600,5),I(`ichor`,`Ichor`,`Upgrade`,0,600,5),I(`time`,`Research time (seconds)`,`Upgrade`,5,300,5),I(`amount`,`Bonus per level`,`Upgrade`,-60,100,.5)],ve=[I(`startShards`,`Starting shards`,`Start`,0,5e3,25),I(`startIchor`,`Starting ichor`,`Start`,0,5e3,25),I(`startWorkers`,`Starting workers`,`Start`,1,20,1),I(`maxSupply`,`Supply cap`,`Start`,50,300,10),I(`shardTrip`,`Shards per trip`,`Economy`,1,20,1),I(`ichorTrip`,`Ichor per trip`,`Economy`,1,20,1),I(`shardTime`,`Shard mining seconds`,`Economy`,.5,8,.1),I(`ichorTime`,`Ichor gathering seconds`,`Economy`,.5,8,.1),I(`shardNode`,`Shards per node`,`Economy`,200,5e3,50),I(`ichorNode`,`Ichor per well`,`Economy`,200,1e4,50),I(`uphillPenalty`,`Uphill damage reduction (%)`,`Combat`,0,80,5),I(`shieldRegen`,`Shield recharge per second`,`Combat`,0,20,.5),I(`shieldDelay`,`Shield recharge delay`,`Combat`,0,30,.5),I(`energyRegen`,`Energy per second`,`Combat`,0,5,.05),I(`blightSpeed`,`Speed bonus on blight (%)`,`Race mechanics`,0,80,5),I(`larvaTime`,`Seconds per larva`,`Race mechanics`,2,40,1),I(`larvaMax`,`Larvae per Maw`,`Race mechanics`,1,8,1),I(`repairRate`,`Repair health per second`,`Race mechanics`,1,60,1),I(`addonTechShards`,`Tech Annex shards`,`Race mechanics`,0,300,5),I(`addonTechIchor`,`Tech Annex ichor`,`Race mechanics`,0,300,5),I(`addonTwinShards`,`Twin Annex shards`,`Race mechanics`,0,300,5),I(`addonTwinIchor`,`Twin Annex ichor`,`Race mechanics`,0,300,5),I(`addonTime`,`Annex build seconds`,`Race mechanics`,1,120,1),I(`warpTime`,`Rift Step arrival seconds`,`Race mechanics`,1,20,.5),I(`nightmareBonus`,`Nightmare income bonus (%)`,`Opponents`,0,100,5)],ye=(e,t,n,r,i)=>{for(let a of n){let n=e?.[a.key];a.type===`num`?(typeof n!=`number`||!Number.isFinite(n)||n<a.min||n>a.max)&&n!==t?.[a.key]&&i.push(`${r}: ${a.label} must be ${a.min} to ${a.max}`):a.type===`enum`?a.options.includes(n)||i.push(`${r}: ${a.label} is not a valid choice`):typeof n!=`boolean`&&i.push(`${r}: ${a.label} must be on or off`)}},be=(e,t,n)=>{let r={...t};for(let t of n)e?.[t.key]!==void 0&&(r[t.key]=e[t.key]);return r};function xe(e,t){let n=[],r=(e,t)=>Array.isArray(e)?e.find(e=>e&&e.id===t):void 0,i=t.defs.map(t=>{let i=r(e?.defs,t.id);if(!i)return t;let a=be(i,t,pe);return a.look=be(i.look,t.look,he),a.weapons=t.weapons.map((e,r)=>{let a=be(i.weapons?.[r],e,me);return ye(a,e,me,`${t.name} weapon`,n),a}),ye(a,t,pe,t.name,n),ye(a.look,t.look,he,t.name,n),a}),a=t.abilities.map(t=>{let i=be(r(e?.abilities,t.id),t,ge);return ye(i,t,ge,t.name,n),i}),o=t.upgrades.map(t=>{let i=be(r(e?.upgrades,t.id),t,_e);return ye(i,t,_e,t.name,n),i}),s=be(e?.rules,t.rules,ve);ye(s,t.rules,ve,`Rules`,n),s.matrix=structuredClone(t.rules.matrix);for(let t of de)for(let r of fe){let i=e?.rules?.matrix?.[t]?.[r];i!==void 0&&(typeof i==`number`&&i>=0&&i<=300?s.matrix[t][r]=i:n.push(`Damage table ${t}/${r} must be 0 to 300`))}return{balance:{version:Number.isInteger(e?.version)?e.version:t.version,name:String(e?.name??t.name).slice(0,60),rules:s,defs:i,abilities:a,upgrades:o},errors:n}}var L=`umbral.settings`,Se=matchMedia(`(pointer: coarse)`).matches,Ce=Se&&Math.min(screen.width,screen.height)<700;Ce&&document.documentElement.classList.add(`phone`);var we={quality:Ce?`low`:`medium`,music:40,sound:70,scroll:50,edge:!0,bars:`damaged`,name:`Commander`,intro:!0,miners:!0,motion:!matchMedia(`(prefers-reduced-motion: reduce)`).matches};try{Object.assign(we,JSON.parse(localStorage.getItem(L)??`{}`))}catch{}var R=()=>{try{localStorage.setItem(L,JSON.stringify(we))}catch{}},Te=[0xff9a1f,3116031,0xd63cff,3135098,0xff3b52,0xf4f0e0,0xffe23b,1562319],z=[`Orange`,`Blue`,`Violet`,`Green`,`Red`,`White`,`Yellow`,`Teal`],B=e=>`#`+e.toString(16).padStart(6,`0`),Ee=null,et,tt,nt,rt=0,it=``,at=0,ot={};function st(){if(Ee){Ee.resume();return}try{Ee=new AudioContext}catch{return}let e=Ee.createDynamicsCompressor();e.connect(Ee.destination),et=Ee.createGain(),tt=Ee.createGain(),et.connect(e),tt.connect(e),nt=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate);let t=nt.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;if(ct(),it){let e=it;it=``,pt(e)}}function ct(){Ee&&(et.gain.value=we.sound/100*.85,tt.gain.value=we.music/100*1.2)}function V(e,t,n,r,i,a=0,o=0,s=et){if(!Ee)return;let c=Ee.currentTime+o,l=Ee.createOscillator(),u=Ee.createGain(),d=Ee.createStereoPanner();l.type=r,l.frequency.setValueAtTime(Math.max(20,e),c),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(i,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+n),d.pan.value=a,l.connect(u).connect(d).connect(s),l.start(c),l.stop(c+n+.02)}function lt(e,t,n,r,i=0,a=e,o=0,s=et){if(!Ee)return;let c=Ee.currentTime+o,l=Ee.createBufferSource(),u=Ee.createBiquadFilter(),d=Ee.createGain(),f=Ee.createStereoPanner();l.buffer=nt,l.loop=!0,u.type=`bandpass`,u.Q.value=t,u.frequency.setValueAtTime(e,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,a),c+n),d.gain.setValueAtTime(r,c),d.gain.exponentialRampToValueAtTime(1e-4,c+n),f.pan.value=i,l.connect(u).connect(d).connect(f).connect(s),l.start(c,Math.random()),l.stop(c+n+.02)}function ut(e,t=1,n=0){if(!Ee||we.sound===0||t<.03)return;let r=Ee.currentTime,i=e.startsWith(`fire`)?.045:e.startsWith(`die`)?.06:.03;if(r-(ot[e]??-1)<i)return;ot[e]=r;let a=.92+Math.random()*.16;switch(e){case`click`:V(900,500,.05,`square`,.12);break;case`back`:V(500,300,.07,`square`,.1);break;case`error`:V(160,120,.16,`sawtooth`,.22);break;case`place`:lt(300,1,.2,.5),V(120,60,.18,`square`,.25);break;case`alert`:V(660,660,.12,`square`,.16),V(440,440,.2,`square`,.16,0,.14);break;case`done`:V(392,392,.12,`triangle`,.3),V(587,587,.24,`triangle`,.3,0,.1);break;case`win`:[262,330,392,523].forEach((e,t)=>V(e,e,.9,`sawtooth`,.14,0,t*.16));break;case`lose`:[262,247,208,131].forEach((e,t)=>V(e,e*.98,1,`sawtooth`,.14,0,t*.24));break;case`fire.covenant`:lt(1500*a,.8,.09,.55*t,n,400),V(210*a,70,.08,`square`,.16*t,n);break;case`fire.covenant.big`:lt(420*a,.6,.45,+t,n,80),V(120,32,.4,`sawtooth`,.4*t,n);break;case`fire.skarn`:lt(900*a,3,.12,.5*t,n,2400),V(320*a,110,.1,`sawtooth`,.09*t,n);break;case`fire.skarn.big`:lt(260*a,1,.35,.8*t,n,90),V(90,40,.3,`sawtooth`,.3*t,n);break;case`fire.aelyth`:V(1250*a,380,.13,`triangle`,.24*t,n),V(1880*a,700,.09,`sine`,.12*t,n);break;case`fire.aelyth.big`:V(240*a,1400,.3,`sawtooth`,.12*t,n),lt(3e3,2,.3,.3*t,n,700);break;case`die.covenant`:lt(500*a,.7,.35,.7*t,n,90);break;case`die.skarn`:lt(700*a,2,.3,.7*t,n,160),V(420*a,90,.28,`sawtooth`,.12*t,n);break;case`die.aelyth`:V(900*a,1900,.45,`sine`,.18*t,n),lt(4e3,3,.4,.25*t,n,900);break;case`boom`:lt(220*a,.5,.7,1.1*t,n,45),V(75,28,.6,`sine`,.6*t,n);break;case`sel.covenant`:V(196*a,196*a,.07,`square`,.14),V(247*a,247*a,.1,`square`,.12,0,.07);break;case`sel.skarn`:V(170*a,260*a,.16,`sawtooth`,.11),lt(700,4,.14,.2);break;case`sel.aelyth`:V(523*a,523*a,.3,`sine`,.2),V(784*a,784*a,.3,`sine`,.11,0,.05);break;case`ack.covenant`:V(262*a,196*a,.1,`square`,.13),lt(2200,2,.05,.16);break;case`ack.skarn`:V(280*a,130*a,.16,`sawtooth`,.11),lt(500,3,.15,.2,0,1200);break;case`ack.aelyth`:V(784*a,1046*a,.24,`sine`,.18);break;case`cast`:V(300,1300,.35,`sine`,.22*t,n),lt(1800,2,.4,.3*t,n,500);break;case`storm`:lt(2600,1,.6,.8*t,n,300),V(1600,200,.4,`sawtooth`,.12*t,n);break;case`chain`:lt(3200*a,3,.16,.5*t,n,900);break;case`deposit`:V(1200*a,1600,.05,`sine`,.05*t,n)}}var dt={menu:{root:55,scale:[0,2,3,5,7,8,10],bass:`sawtooth`,lead:`triangle`,bpm:66,seq:[0,4,2,6,4,3,2,1],chords:[[0,2,4],[5,0,2],[3,5,0],[4,6,1]]},covenant:{root:49,scale:[0,2,3,5,7,8,11],bass:`sawtooth`,lead:`square`,bpm:84,seq:[0,0,4,0,5,4,2,1],chords:[[0,2,4],[0,3,5],[5,0,2],[4,6,1]]},skarn:{root:46,scale:[0,1,3,5,6,8,10],bass:`sawtooth`,lead:`sawtooth`,bpm:92,seq:[0,1,0,4,0,3,1,0],chords:[[0,2,4],[1,3,5],[0,2,4],[6,1,3]]},aelyth:{root:58,scale:[0,2,4,6,7,9,11],bass:`triangle`,lead:`sine`,bpm:72,seq:[0,4,6,3,5,2,4,1],chords:[[0,2,4],[1,3,5],[4,6,1],[3,5,0]]}};function ft(e){at=Math.min(1,at+e)}function pt(e){if(e===it||(it=e,clearTimeout(rt),!Ee||!e))return;let t=dt[e]??dt.menu,n=60/t.bpm/2,r=0,i=Ee.currentTime+.1,a=(e,n=0)=>t.root*2**((t.scale[(e%7+7)%7]+12*(Math.floor(e/7)+n))/12),o=()=>{if(Ee&&it===e){for(;i<Ee.currentTime+.5;){let e=Math.max(0,i-Ee.currentTime),o=Math.floor(r/16),s=t.chords[o%4],c=r%16;if(c===0)for(let t of s)mt(a(t,2),n*16,e);(c%4==0||c%4==3&&at>.25)&&V(a(s[0],0),a(s[0],0)*.995,n*1.7,t.bass,.2,0,e,tt),o%8>1&&c%2==0&&(c%4==0||Math.random()<.55)&&V(a(s[0]+t.seq[(c/2+o)%8],2),a(s[0]+t.seq[(c/2+o)%8],2),n*2.4,t.lead,t.lead===`sine`||t.lead===`triangle`?.13:.035,Math.sin(r)*.5,e,tt),at>.12&&(c%4==0&&V(120,38,.16,`sine`,.55*Math.min(1,at+.4),0,e,tt),c%8==4&&lt(1700,.8,.13,.3*at,0,900,e,tt),c%2&&lt(7e3,2,.04,.14*at,.2,7e3,e,tt)),at*=.985,r++,i+=n}rt=window.setTimeout(o,120)}};o()}function mt(e,t,n){if(!Ee)return;let r=Ee.currentTime+n,i=Ee.createBiquadFilter(),a=Ee.createGain();i.type=`lowpass`,i.frequency.setValueAtTime(300,r),i.frequency.linearRampToValueAtTime(900,r+t/2),i.frequency.linearRampToValueAtTime(300,r+t),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+t*.3),a.gain.linearRampToValueAtTime(1e-4,r+t*1.1),i.connect(a).connect(tt);for(let n of[-5,6]){let a=Ee.createOscillator();a.type=`sawtooth`,a.frequency.value=e,a.detune.value=n,a.connect(i),a.start(r),a.stop(r+t*1.1)}}function H(e,t=null,...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e.startsWith(`on`)?a[e]=n:e===`html`?a.innerHTML=n:e===`style`?a.style.cssText=n:e in a&&e!==`list`&&e!==`form`?a[e]=n:a.setAttribute(e,n===!0?``:String(n)));for(let e of n.flat())e&&a.append(e);return a}var ht=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),gt=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,_t={board:`M4 9l8-5 8 5-8 4zM12 21v-6M9 17l3-3 3 3`,unload:`M4 8l8-5 8 5-8 4zM12 14v7M9 18l3 3 3-3`,attack:`M4 20l4-4M7 13l4 4M9 15L20 4M20 4h-4M20 4v4`,move:`M4 12h14M13 6l6 6-6 6`,stop:`M8 4h8l4 4v8l-4 4H8l-4-4V8z`,hold:`M12 3l7 3v6c0 5-4 8-7 9-3-1-7-4-7-9V6z`,patrol:`M4 9h13l-3-4M20 15H7l3 4`,build:`M4 20h16M6 20V10l6-5 6 5v10M10 20v-6h4v6`,gather:`M12 3l5 6-5 12-5-12zM7 9h10`,return:`M20 18V9H7M11 5L7 9l4 4`,repair:`M14 6a4 4 0 015 5l-3-1-2 2 1 3a4 4 0 01-5-5L4 16l3 4 7-7`,rally:`M6 21V4l12 4-12 5`,siege:`M4 20h16M7 20l5-8 5 8M12 12L17 4`,burrow:`M4 9h16M12 12v8M8 16l4 4 4-4M7 9l2-4M15 9l2-4`,cloak:`M3 12c5-7 13-7 18 0-5 7-13 7-18 0zM4 20L20 4`,stim:`M12 3v8M8 7l4-4 4 4M12 21a6 6 0 006-6c0-3-3-4-6-4s-6 1-6 4a6 6 0 006 6z`,heal:`M9 4h6v5h5v6h-5v5H9v-5H4V9h5z`,snipe:`M12 5a7 7 0 100 14 7 7 0 000-14zM12 2v6M12 16v6M2 12h6M16 12h6`,judgement:`M12 3v18M6 9h12M8 21h8M9 3h6`,scan:`M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0M4 12a8 8 0 018-8M20 12a8 8 0 01-8 8`,nullpulse:`M12 12m-3 0a3 3 0 106 0 3 3 0 10-6 0M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2`,ensnare:`M4 4l16 16M20 4L4 20M12 3v18M3 12h18M7 7h10v10H7z`,miasma:`M5 15a4 4 0 014-6 5 5 0 019 2 3 3 0 010 6H8a3 3 0 01-3-2zM9 20v1M14 20v1`,shroud:`M4 20V10a8 8 0 0116 0v10l-3-3-2 3-3-3-3 3-2-3z`,devour:`M4 8c4 5 12 5 16 0M4 16c4-5 12-5 16 0M8 10l1 2M12 11v2M16 10l-1 2`,storm:`M13 2L6 13h5l-2 9 9-13h-6z`,stasis:`M7 3h10M7 21h10M8 3c0 6 8 6 8 9s-8 3-8 9M16 3c0 6-8 6-8 9s8 3 8 9`,tech:`M12 3l8 5v8l-8 5-8-5V8zM12 8v8M8 12h8`,twin:`M4 7h7v10H4zM13 7h7v10h-7z`,cancel:`M5 5l14 14M19 5L5 19`,up:`M12 20V5M6 11l6-6 6 6`,warp:`M12 3a9 9 0 109 9M12 7a5 5 0 105 5M12 12h9`},vt=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${_t[e]??_t.up}"/></svg>`,yt=`Captain Marr`,bt=`Brother Kord`,xt=`The Hunger`,St=`Keeper Iun`,Ct={bell:{title:`The Last Bell`,place:`Gravelight Descent`,art:`warden`,before:[`The scout ship Contrition came down hard in the drowned streets of Gravelight. Captain Ysolde Marr has ten Wardens, one field surgeon, and no way to call the fleet.`,`There is a bell tower at the end of the old processional. It has not rung since Earth went dark. Brother Kord thinks he can make it ring.`],tip:`You have no base here, so every soldier counts. Use attack-move (A, then click) and keep Kord behind the others.`,goals:{kord:`Keep Brother Kord alive`,crew:`Find the stranded crew`,lost:`Rescue the pinned Cinderguards`,tower:`Bring Kord to the bell tower`,ring:`Hold while the bell rings`},lost:{kord:`Brother Kord is dead, and nobody else knows how to wake the bell. Keep him behind the line.`,all:`The squad is gone.`},lines:{wake:[yt,`Everyone still breathing, on your feet. The rest of the crew came down east of here. We find them first.`],first:[bt,`Something is moving in the dark ahead. That is not wind, Captain.`],lost:[yt,`Cinderguards, fall in behind me. Bring the fuel.`],crew:[yt,`Good. Two Bulwarks and six rifles. Now the tower: through the middle hall, then back along the top.`],see:[bt,`I can see the tower. Two hundred years, and it is still standing.`],ring:[bt,`The mechanism turns. Give me a little over a minute and the whole fleet will hear it.`],answer:[yt,`The fleet is not the only thing that heard it. Hold the steps!`]},after:`The bell rings for the first time in two centuries. Far above, a fleet turns its prow toward Gravelight. Far below, under the stone, something much older turns over in its sleep.`},vigil:{title:`Hold the Vigil`,place:`Gravelight Row`,art:`bastion`,before:[`The fleet is coming, but it needs ten minutes to find a landing. Marr has a Bastion, a handful of Servitors, and a hill with one road up.`,`The Skarn have followed the sound of the bell. They will keep coming until it stops, or until they do.`],tip:`Build Wardens without pause and put them at the top of the ramp. Later, a Foundry with a Tech Annex makes Bulwarks, and its Anchor drill research lets them shell from very long range.`,goals:{dawn:`Hold until the fleet lands`,nest:`Burn the brood nest to the east`},lost:{all:`The hill has fallen. Try training soldiers earlier, and more of them at once.`},lines:{land:[yt,`Ten minutes. Raise a foundry, fill the hall with rifles, and nobody goes down that ramp without my word.`],scent:[bt,`They are gathering in the south. Not many yet. They are testing us.`],nest:[bt,`There is a brood nest east of the hill, and it keeps hatching more. Burn it and this side goes quiet.`],burned:[yt,`The nest is ash. That is one less mouth.`],half:[yt,`The fleet has our light. Keep standing.`],last:[bt,`The ground is shaking. Captain, I believe that was the testing. This is the answer.`]},after:`Landing fires split the clouds, and the swarm breaks on the hill. Among the dead, Kord finds one Skarn facing the wrong way. It was not running at the Bastion. It was listening to something further off.`},hunger:{title:`What the Hunger Heard`,place:`Weeping Fen`,art:`ripper`,before:[`You are the Skarn. You do not have a name. You have a hunger, and lately you have a direction.`,`Beneath the bell there was another sound: thin, bright, a thousand voices holding one note. The metal people have built on the path to it. Remove them.`],tip:`Skarn win by numbers. Spend every larva, take a second Maw early, and hit each outpost with everything at once.`,goals:{o1:`Devour the river outpost`,o2:`Devour the foundry outpost`,o3:`Devour the hill outpost`,heart:`Break the Bastion`},lost:{all:`The brood is burned out. Keep some of it home when the patrols come.`},lines:{wake:[xt,`Hatch. Spread. There is a song past the water, and there is metal in the way of it.`],hunted:[xt,`The metal people come looking. Let them find us.`],taste:[xt,`We eat the outpost. We taste iron, and oil, and a word: Lantern.`],learn:[xt,`We eat the foundry. We taste a map. The Lantern is a sun, a small one, kept under glass.`],light:[xt,`We eat the hill. We taste fear. They did not know what they were guarding.`]},after:`The Bastion opens, and the Hunger learns what it was listening to. The Aelyth stored their dead in a captured star and called it the Lantern. A thousand voices. A thousand mouthfuls.`},choir:{title:`The Glass Choir`,place:`Broken Halo`,art:`strider`,before:[`Keeper Iun has tended the Lantern since before there were humans to be afraid of. Every light in it was once a person. Some of them were hers.`,`Three shrines can draw a veil across the sky and hide the Lantern from the swarm. They have been dark for an age. Light them again.`],tip:`Clear each shrine, then keep soldiers beside it until it lights. Your shields recharge out of combat, so step back, wait, and go in fresh.`,goals:{s1:`Light the near shrine`,s2:`Light the eastern shrine`,s3:`Light the southern shrine`,veil:`Survive while the veil closes`},lost:{all:`The Nexus is dark, and the Lantern stands uncovered. Leave a few soldiers and an Arc Lance at home.`},lines:{wake:[St,`Wake, my dear ones. I am sorry. I would not ask if there were anybody left alive to ask instead.`],s1:[St,`One. I had forgotten that note. It was my brother who sang it.`],s2:[St,`Two. They hear us now, all of them, dead and hungry both.`],s3:[St,`Three. The chord is whole.`],veil:[St,`The veil is closing. Two minutes. Let nothing through.`]},after:`The veil closes a moment too late. The swarm has seen the light, and it will not forget. Iun does something no Aelyth has done in an age. She opens a channel to the living and asks for help.`},lantern:{title:`One Light Left`,place:`Anvil of Ash`,art:`beacon`,before:[`The Lantern has come to rest on the Anvil of Ash, because it can run no further. Two hives have rooted south of it. Iun has eighteen guards. Marr has a fleet, and an old debt to a bell.`,`If the Lantern breaks, every soul in it goes into the swarm.`],tip:`The Lantern stands in the centre of the map. Help its guards through the great assault at seven minutes, then strike one hive at a time.`,goals:{lantern:`Keep the Lantern alight`,east:`Destroy the eastern hive`,west:`Destroy the western hive`},lost:{lantern:`The Lantern is broken. Keep an army near the centre when the swarm masses.`,all:`The landing has been overrun.`},lines:{wake:[St,`We can hold the glass, Captain. We cannot march. The hives must be yours.`],coming:[yt,`Contacts from the south, moving on the Lantern. Anyone with a rifle, look alive.`],mass:[St,`They are massing in the south, more than I can count. Captain, come to the centre. Please.`],east:[yt,`The eastern hive is down.`],west:[yt,`The western hive is down.`]},after:`The last hive burns, and for the first time in an age the Lantern does not dim. Iun asks what the Covenant wants in return. Marr thinks about it for a while. Then she asks whether there is room in there for a few names from home.`},ferry:{title:`The Drowned Quarter`,place:`Gravelight, below the bell`,art:`ferryman`,before:[`The names are in Gravelight. The old city kept a roll of its dead, four hundred years of them, in an archive nobody has visited since the streets fell into the dark.`,`What is left of the quarter hangs over the drop in pieces. Marr has a squad, two Ferrymen, and Brother Kord, who has asked very politely not to be dropped.`],tip:`Select soldiers and right-click a Ferryman to board. Then select the ship, choose Unload and click where to land. Each ship carries 8 supply, so land both together.`,goals:{kord:`Keep Brother Kord alive`,ships:`Keep a Ferryman flying`,crew:`Reach the stranded survivors`,guns:`Recover the two Bulwarks`,archive:`Bring Kord to the archive`,light:`Bring Kord to the landing light`,ring:`Hold while the names are sent`},lost:{kord:`Brother Kord is dead, and nobody else can read the old hand. Land soldiers first, and bring him over once it is quiet.`,ships:`Both ships are down, and there is no other way off the island. Keep them behind your soldiers after a landing.`,all:`The squad is gone.`},lines:{wake:[yt,`No bridges left. We fly from here. Two ships, everybody in, and nobody looks down.`],board:[bt,`There are people on the next island, Captain. I can see a lamp. Somebody is still trimming it.`],crew:[yt,`You kept that lamp lit for eleven days, and a Ferryman running? Bring it. You are coming with us.`],guns:[yt,`Two Bulwarks, still fuelled. One to a ship, with room for four rifles beside each. Mind the paint.`],archive:[bt,`Here. All of them. Bakers, bell-ringers, a child called Tam who lived nine days. I have the roll, and seven people who were guarding it with their lives, and they have the old tower working. Now I need the light to the north to send it.`],wings:[yt,`Wings, coming out of the dark. Rifles up, and keep the ships close.`],light:[bt,`It still burns. Give me one minute, and please do not let me skip any.`],names:[yt,`Something is carrying them across. They have learned to fly their dead weight over, same as us. Hold!`]},after:`Forty thousand names go up through the cloud, and the Lantern takes every one. Then, from the far side of the world, something answers. It is reading the names back. It knows some of them already.`},carry:{title:`The Mouth That Carries`,place:`The Lamplit Shoals`,art:`gullet`,before:[`You are what is left of the Hunger. You ate a hive once and found a word in it. You ate a soldier and found a name. You have been keeping them. You did not know that was what you were doing.`,`Now there are names in the sky, and the metal people have lit lamps on the shoals to guide more. You cannot walk there. So grow a mouth that carries.`],tip:`A Gullet holds 16 Rippers. Take three or four, land everything at once away from the towers, and bring Spitters for the ships that come for you.`,goals:{o1:`Devour the western lamp`,o2:`Devour the southern lamp`,heart:`Break the Bastion of lamps`},lost:{all:`The brood is burned out. Leave some of it home: the metal people land behind you.`},lines:{wake:[xt,`There is water, and there is light past the water. We will be carried.`],mouths:[xt,`Two mouths are ready. Let the small ones climb in. They are not afraid. They have never been afraid.`],hunted:[xt,`The metal people have mouths of their own. Watch the shore.`],names:[xt,`We eat the lamp. Inside it: Ilse. Joren. Tam, nine days. We do not chew these. We hold them.`],voices:[xt,`So many. They are loud. They are asking us where they are. We do not know what to tell them.`]},after:`The last lamp goes out, and it is very quiet, and for the first time the Hunger does not want anything. Under the Throat of the World the First Maw wakes, and feels its children keeping food they have not swallowed. It is not pleased.`},voices:{title:`All the Voices`,place:`Throat of the World`,art:`pilgrim`,before:[`Iun hears them through the glass: not the Lantern's dead but others, thousands, held in the swarm and crying out to be let go. Everyone the Skarn ever ate is still there. The First Maw keeps them.`,`Two shrines stand on the rocks beside it. Wake them, and the voices will have somewhere to go. Then somebody has to open the door.`],tip:`Clear a shrine island with two or three full Arks, then stand beside the shrine until it wakes. Save your strongest constructs for the First Maw, and leave a guard at home for the landings.`,goals:{v1:`Wake the southern shrine`,v2:`Wake the eastern shrine`,first:`Destroy the First Maw`},lost:{all:`The Nexus is dark, and the voices have nobody left to call to. Keep a few soldiers and an Arc Lance at home.`},lines:{wake:[St,`Fold yourselves small, dear ones. The Arks will carry you. They carried your grandmothers.`],v1:[St,`This one was a bell. It has been waiting for somebody to ring it.`],v2:[St,`Listen. That is not our tongue. That is human. That is a child, counting to nine.`],marr:[yt,`Keeper, this is Contrition. I have eight rifles, one ship and no orders to be here. Where do you want us?`]},after:`The First Maw splits, and what comes out of it is light. It goes up past the Arks, past the fleet, and into the glass, and it takes a long time, because there are so many. When it is over the swarm stands in the ash and does not attack. Kord takes out the roll, and turns to a clean page, and asks it what it would like to be called.`}},wt=`QWERTASDFGZXCVB`,Tt=class{el;g;v;me;host;art;sel=[];mode={k:`none`};groups=Array.from({length:10},()=>[]);lastGroup={n:-1,t:0};sub=``;cards=[];mx=0;my=0;inside=!1;drag=null;pan=null;keys=new Set;over;o2;mini;m2;miniBg;q={};sig=``;alertAt=null;alertT=-999;pings=[];lastClick={t:0,id:0};miniDrag=!1;ac=new AbortController;blocked=!1;onSelect=null;constructor(e,t,n,r,i,a){this.g=t,this.v=n,this.me=r,this.host=i,this.art=a;let s=r>=0?t.players[r].race:`covenant`,c=this.q;this.el=H(`div.hud`,{"data-race":s},this.over=H(`canvas.over`),H(`div.res`,null,H(`span.r.shards`,{title:`Shards`},H(`i`),c.s=H(`b`)),H(`span.r.ichor`,{title:`Ichor`},H(`i`),c.i=H(`b`)),H(`span.r.supply`,{title:`Supply used and available`},H(`i`),c.u=H(`b`)),c.clock=H(`span.clock`),H(`button.menuBtn`,{onclick:()=>i.menu()},`Menu`)),c.idle=H(`button.idle`,{title:`Select an idle worker (F1)`,onclick:()=>this.idleWorker()}),c.msgs=H(`div.msgs`,{role:`status`,"aria-live":`polite`}),c.hint=H(`div.hint`),r>=0?H(`div.fingers`,null,H(`button.btn.sm`,{onclick:()=>this.army()},`All army`),H(`button.btn.sm`,{onclick:()=>this.mode.k===`none`?this.select([]):this.setMode({k:`none`})},`Cancel`)):null,H(`div.bar`,null,H(`div.pane.mini`,null,this.mini=H(`canvas`,{width:220,height:220})),H(`div.pane.info`,null,c.info=H(`div.infoIn`)),H(`div.pane.card`,null,c.card=H(`div.grid`))),c.tip=H(`div.tip`),c.chat=H(`input.chat`,{maxLength:160,placeholder:`Message everyone. Enter sends, Esc closes.`})),e.append(this.el),this.o2=this.over.getContext(`2d`),this.m2=this.mini.getContext(`2d`),this.miniBg=rn(t.map,220),this.resize(),this.bind();let l=(r>=0?t.ents.find(e=>e.owner===r&&e.kind===`building`):null)??(r>=0?t.ents.find(e=>e.owner===r&&e.kind===`unit`):null);t.mission?.def.bare.includes(0)&&this.el.classList.add(`nobase`),t.mission&&this.el.append(c.goals=H(`div.pane.goals`,{"aria-live":`polite`}),c.story=H(`div.story`,{"aria-live":`polite`})),c.goals&&(c.goals.onclick=()=>c.goals.classList.toggle(`fold`)),l?(n.cx=l.x/o,n.cz=l.y/o+2):(n.cx=t.map.w/2,n.cz=t.map.h/2)}resize(){this.over.width=innerWidth,this.over.height=innerHeight}dispose(){this.ac.abort(),this.el.remove()}bind(){let e=this.v.canvas,t={signal:this.ac.signal};this.bindTouch(t),e.oncontextmenu=e=>e.preventDefault(),this.el.oncontextmenu=e=>e.preventDefault(),addEventListener(`mousemove`,e=>{if(this.mx=e.clientX,this.my=e.clientY,this.inside=!this.touch,this.drag&&!this.drag.on&&Math.hypot(e.clientX-this.drag.x,e.clientY-this.drag.y)>6&&(this.drag.on=!0),this.pan){let t=this.v.zoom/620;this.v.cx-=(e.clientX-this.pan.x)*t,this.v.cz-=(e.clientY-this.pan.y)*t*1.25,this.pan={x:e.clientX,y:e.clientY}}this.miniDrag&&this.miniGo(e)},t),document.addEventListener(`mouseleave`,()=>{this.inside=!1},t),addEventListener(`blur`,()=>{this.keys.clear(),this.inside=!1,this.drag=null},t),e.addEventListener(`mousedown`,e=>{if(!this.blocked){if(document.activeElement?.blur?.(),e.button===1)this.pan={x:e.clientX,y:e.clientY},e.preventDefault();else if(e.button===0){if(this.mode.k===`target`||this.mode.k===`build`){this.confirm(e.clientX,e.clientY,e.shiftKey);return}this.drag={x:e.clientX,y:e.clientY,on:!1}}else if(e.button===2){if(this.mode.k!==`none`){this.setMode({k:`none`});return}this.smart(e.clientX,e.clientY,e.shiftKey)}}},t),addEventListener(`mouseup`,e=>{if(e.button===1&&(this.pan=null),e.button===0&&(this.miniDrag=!1,this.drag)){let t=this.drag;this.drag=null,t.on?this.boxSelect(t.x,t.y,e.clientX,e.clientY,e.shiftKey):this.clickSelect(e.clientX,e.clientY,e.shiftKey,e.ctrlKey)}},t),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.v.zoom=Math.max(13,Math.min(34,this.v.zoom*(e.deltaY>0?1.1:.91)))},{passive:!1,...t}),this.mini.addEventListener(`mousedown`,e=>{if(e.button===2){let t=this.miniPos(e);this.orderAt(t.x,t.z,null,e.shiftKey)}else if(this.mode.k===`target`){let t=this.miniPos(e);this.target(t.x,t.z,null,e.shiftKey)}else this.miniDrag=!0,this.miniGo(e)},t),addEventListener(`keydown`,e=>this.key(e),t),addEventListener(`keyup`,e=>this.keys.delete(e.code),t),this.q.chat.addEventListener(`keydown`,e=>{e.stopPropagation();let t=this.q.chat;e.key===`Enter`&&(t.value.trim()&&this.host.chat?.(t.value.trim()),t.value=``,t.classList.remove(`on`),t.blur()),e.key===`Escape`&&(t.classList.remove(`on`),t.blur())},t)}touch=Se;bindTouch(e){this.el.classList.toggle(`touch`,Se);let t=this.v.canvas,n={passive:!1,...e},r=null,i=null,a=0,o=e=>{let[t,n]=[e.touches[0],e.touches[1]];return{d:Math.max(20,Math.hypot(t.clientX-n.clientX,t.clientY-n.clientY)),x:(t.clientX+n.clientX)/2,y:(t.clientY+n.clientY)/2}},s=(e,t)=>{let n=this.v.zoom/620*(900/innerHeight),r=this.g.map;this.v.cx=Math.max(0,Math.min(r.w,this.v.cx-e*n)),this.v.cz=Math.max(0,Math.min(r.h,this.v.cz-t*n*1.25))},c=()=>{clearTimeout(a),r=null,i=null,this.drag=null};addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(this.touch=!1)},e),e.signal.addEventListener(`abort`,()=>clearTimeout(a)),t.addEventListener(`touchstart`,e=>{if(e.preventDefault(),this.touch=!0,this.inside=!1,this.el.classList.add(`touch`),this.blocked)return;if(document.activeElement?.blur?.(),this.q.tip.classList.remove(`on`),clearTimeout(a),e.touches.length>1){r=null,this.drag=null,i=o(e);return}let t=e.touches[0],n={x:t.clientX,y:t.clientY,moved:!1,box:!1};r=n,a=window.setTimeout(()=>{r!==n||n.moved||this.mode.k===`target`||this.mode.k===`build`||(n.box=!0,this.mx=n.x,this.my=n.y,this.drag={x:n.x,y:n.y,on:!0},navigator.vibrate?.(15))},350)},n),t.addEventListener(`touchmove`,e=>{if(e.preventDefault(),this.blocked)return;if(i&&e.touches.length>1){let t=o(e);this.v.zoom=Math.max(13,Math.min(34,this.v.zoom*i.d/t.d)),s(t.x-i.x,t.y-i.y),i=t;return}let t=e.touches[0];r&&(r.box?(this.mx=t.clientX,this.my=t.clientY):!r.moved&&Math.hypot(t.clientX-r.x,t.clientY-r.y)<12||(r.moved=!0,clearTimeout(a),s(t.clientX-r.x,t.clientY-r.y),r.x=t.clientX,r.y=t.clientY))},n),t.addEventListener(`touchend`,e=>{e.preventDefault(),clearTimeout(a);let t=r;e.touches.length?r=null:(c(),t&&!this.blocked&&(t.box?this.boxSelect(t.x,t.y,this.mx,this.my,!1):t.moved||this.tap(t.x,t.y)))},n),t.addEventListener(`touchcancel`,c,e);let l=e=>{if(e.preventDefault(),this.touch=!0,this.inside=!1,this.blocked)return;let t=e.touches[0];if(this.mode.k===`target`&&e.type===`touchstart`){let e=this.miniPos(t);this.target(e.x,e.z,null,!1)}else this.mode.k!==`target`&&this.miniGo(t)};this.mini.addEventListener(`touchstart`,l,n),this.mini.addEventListener(`touchmove`,l,n)}tap(e,t){if(this.mx=e,this.my=t,this.mode.k===`target`||this.mode.k===`build`)return this.confirm(e,t,!1);let n=this.v.pick(e,t);for(let[r,i]of[[14,0],[-14,0],[0,14],[0,-14]])n??=this.v.pick(e+r,t+i);let r=this.g,i=this.mine(),a=i.some(e=>e.kind===`unit`),o=i.some(e=>r.data.defs[e.def]?.worker);if(n&&n.owner===this.me&&this.me>=0){let a=r.data.defs[n.def];if(!(a.bay&&r.room(n)>0&&i.some(e=>r.portable(e))&&!i.includes(n))&&!(o&&n.kind===`building`&&(a.extractor||a.race===`covenant`&&(!n.done||n.hp<r.D(n).hp))))return this.clickSelect(e,t,!1,!1,n)}if(a){let r=this.v.toGround(e,t);this.orderAt(r.x,r.z,n,!1)}else this.clickSelect(e,t,!1,!1,n)}army(){this.select(this.g.ents.filter(e=>!e.dead&&e.owner===this.me&&e.kind===`unit`&&!this.g.data.defs[e.def].worker&&!this.g.data.defs[e.def].bay&&this.g.data.defs[e.def].id!==`drifter`).map(e=>e.id))}miniPos(e){let t=this.mini.getBoundingClientRect(),n=this.g.map,r=Math.max(n.w,n.h);return{x:Math.max(0,Math.min(n.w-.1,(e.clientX-t.left)/t.width*r-(r-n.w)/2)),z:Math.max(0,Math.min(n.h-.1,(e.clientY-t.top)/t.height*r-(r-n.h)/2))}}miniGo(e){let t=this.miniPos(e);this.v.cx=t.x,this.v.cz=t.z}ents(){return this.sel.map(e=>this.g.get(e)).filter(e=>!!e&&(this.me<0||e.owner===this.me||this.v.team<0||this.g.visibleTo(this.v.team,e)))}mine(){return this.me<0?[]:this.ents().filter(e=>e.owner===this.me)}select(e,t=!1){this.sel=[...new Set(e)],this.sub=``,this.sig=``,this.mode.k!==`none`&&this.setMode({k:`none`}),this.v.selected=new Set(this.sel);let n=this.mine()[0];n&&!t&&ut(`sel.`+this.g.data.defs[n.def].race),this.onSelect?.()}clickSelect(e,t,n,r,i=this.v.pick(e,t)){if(!i){n||this.select([]);return}let a=performance.now()-this.lastClick.t<320&&this.lastClick.id===i.id;if(this.lastClick={t:performance.now(),id:i.id},(a||r)&&i.owner===this.me&&i.kind!==`shards`){let e=this.v.visible.filter(e=>{let t=this.v.screen(e.x,e.y,e.z);return e.e.owner===this.me&&e.e.def===i.def&&t.x>0&&t.x<innerWidth&&t.y>0&&t.y<innerHeight}).map(e=>e.e.id);this.select(n?[...this.sel,...e]:e)}else n&&i.owner===this.me?this.select(this.sel.includes(i.id)?this.sel.filter(e=>e!==i.id):[...this.sel,i.id]):this.select([i.id])}boxSelect(e,t,n,r,i){let a=Math.min(e,n),o=Math.max(e,n),s=Math.min(t,r),c=Math.max(t,r),l=this.v.visible.filter(e=>{if(e.e.owner!==this.me&&this.me>=0||e.e.owner<0)return!1;let t=this.v.screen(e.x,e.y,e.z);return t.x>=a&&t.x<=o&&t.y>=s&&t.y<=c}).map(e=>e.e),u=l.filter(e=>e.kind===`unit`),d=u.filter(e=>!this.g.data.defs[e.def].worker&&this.g.data.defs[e.def].id!==`drifter`),f=u.length?d.length&&d.length*2>u.length?d:u:l.slice(0,1);(f.length||!i)&&this.select(i?[...this.sel,...f.map(e=>e.id)]:f.map(e=>e.id))}idleList(){return this.g.ents.filter(e=>e.owner===this.me&&e.kind===`unit`&&this.g.data.defs[e.def].worker&&!e.orders.length)}idleWorker(){let e=this.idleList();if(!e.length)return;let t=e[(e.findIndex(e=>this.sel.includes(e.id))+1)%e.length];this.select([t.id]),this.v.cx=t.x/o,this.v.cz=t.y/o}send(e){this.host.send({p:this.me,...e})}ack(){let e=this.mine()[0];e&&ut(`ack.`+this.g.data.defs[e.def].race)}smart(e,t,n){let r=this.v.toGround(e,t);this.orderAt(r.x,r.z,this.v.pick(e,t),n)}orderAt(e,t,n,r){if(this.me<0)return;let i=this.mine();if(!i.length)return;let a=i.filter(e=>e.kind===`unit`),s=this.g,c=Math.floor(e*o),l=Math.floor(t*o);if(!a.length){this.send({k:`rally`,ids:i.map(e=>e.id),x:c,y:l,id:n?.id??0}),this.v.marker(e,t,8378623),ut(`click`);return}let u=(e,t,n=0)=>{e.length&&this.send({k:`order`,ids:e.map(e=>e.id),o:t,x:c,y:l,id:n,q:r})},d=a.filter(e=>s.data.defs[e.def].worker),f=a.filter(e=>!s.data.defs[e.def].worker),p=8257440,m=n&&n.owner===this.me&&n.kind===`unit`?n:null,h=m&&!f.length&&s.players[this.me].race===`covenant`&&m.hp<s.D(m).hp,g=a.filter(e=>s.portable(e)),_=a.filter(e=>s.data.defs[e.def].bay);m&&s.data.defs[m.def].bay&&g.length&&!h?(u(g,`board`,m.id),p=8378623):m&&_.length&&s.portable(m)&&!a.includes(m)?(u(_,`fetch`,m.id),u(a.filter(e=>!_.includes(e)),`follow`,m.id),p=8378623):n&&s.enemies(this.me,n.owner)?(u(a,`attack`,n.id),p=0xff4d5e):n&&(n.kind===`shards`||n.kind===`ichor`||n.owner===this.me&&n.kind===`building`&&s.data.defs[n.def].extractor&&n.done)?(u(d,`gather`,n.id),u(f,`move`),p=7332863):n&&n.owner===this.me&&d.length&&s.players[this.me].race===`covenant`&&!s.data.defs[n.def].bio&&(n.hp<s.D(n).hp||!n.done)?(u(d,`repair`,n.id),u(f,`move`),p=0xffb13d):n&&n.owner===this.me&&n.kind===`building`&&s.data.defs[n.def].main&&d.some(e=>e.cargo)?(u(d.filter(e=>e.cargo>0),`return`),u(a.filter(e=>!e.cargo),`move`)):n&&n.kind===`unit`&&!a.includes(n)?u(a,`follow`,n.id):u(a,`move`),this.v.marker(e,t,p),this.ack()}confirm(e,t,n){let r=this.v.toGround(e,t);if(this.mode.k===`build`){let e=this.spot(r.x,r.z,this.mode.ref),t=this.g.canPlace(this.me,this.g.data.byId[this.mode.ref],e.x,e.y);if(t){this.toast(t,!0);return}let i=this.g.data.byId[this.mode.ref],a=this.g.players[this.me];if(a.shards<i.shards||a.ichor<i.ichor){this.toast(a.shards<i.shards?`Not enough shards`:`Not enough ichor`,!0);return}this.send({k:`order`,ids:this.mine().map(e=>e.id),o:`build`,x:e.x*o,y:e.y*o,ref:this.mode.ref,q:n}),ut(`place`),n||this.setMode({k:`none`})}else this.target(r.x,r.z,this.v.pick(e,t),n)}spot(e,t,n){let r=this.g.data.byId[n];if(r.extractor){let n=this.g.wellEnts.find(n=>Math.abs(n.x/1024-e)<3&&Math.abs(n.y/1024-t)<2.5);if(n)return{x:n.tx,y:n.ty}}return{x:Math.round(e-r.w/2),y:Math.round(t-r.h/2)}}target(e,t,n,r){if(this.mode.k!==`target`)return;let i=this.mode,a=Math.floor(e*o),s=Math.floor(t*o),c=this.mine().map(e=>e.id);if(i.o===`rally`)this.send({k:`rally`,ids:c,x:a,y:s,id:n?.id??0});else if(i.o===`warp`){if(this.send({k:`warp`,ids:c,ref:i.ref,x:a,y:s}),r)return}else{if(i.o===`cast`&&this.g.data.ab[i.ref].target===`unit`&&!n){this.toast(`Choose a unit`,!0);return}if(i.o===`fetch`&&!(n&&n.owner===this.me&&this.g.portable(n))){this.toast(`Choose one of your ground units`,!0);return}let e=i.o===`attack`?n&&this.g.enemies(this.me,n.owner)?`attack`:`amove`:i.o;this.send({k:`order`,ids:c,o:e,x:a,y:s,id:i.o===`unload`?0:n?.id??0,ref:i.ref,q:r})}this.v.marker(e,t,i.o===`attack`||i.o===`cast`?0xff4d5e:8257440),this.ack(),r||this.setMode({k:`none`})}setMode(e){this.mode=e,this.sig=``,this.q.hint.textContent=e.k===`target`?this.touch?`${e.label}: tap a target.`:`${e.label}: click a target. Right-click cancels.`:e.k===`build`?this.touch?`Tap where to place ${this.g.data.byId[e.ref].name}.`:`Place ${this.g.data.byId[e.ref].name}. Shift places several. Right-click cancels.`:``,this.v.canvas.style.cursor=e.k===`target`?`crosshair`:``,e.k!==`build`&&this.v.setGhost(``,0,0,!0)}key(e){if(this.blocked||e.target?.tagName===`INPUT`||(this.keys.add(e.code),(e.code.startsWith(`Arrow`)||[`F1`,`F10`,`Tab`,`Space`].includes(e.code))&&e.preventDefault(),e.repeat&&!/^Key/.test(e.code)))return;if(e.code===`F10`)return this.host.menu();if(e.code===`Escape`){if(this.mode.k!==`none`)return this.setMode({k:`none`});let e=this.mine().find(e=>e.kind===`building`&&(!e.done||e.prod.length||e.research||e.morph>=0||e.addonNext));if(e){this.send({k:`cancel`,id:e.id,slot:e.prod.length-1});return}return this.host.menu()}if(e.code===`Enter`&&this.host.chat){this.q.chat.classList.add(`on`),this.q.chat.focus();return}if(e.code===`F1`)return this.idleWorker();if(e.code===`Space`){this.alertAt&&(this.v.cx=this.alertAt.x,this.v.cz=this.alertAt.z);return}if(e.code===`Tab`){let e=this.types();if(e.length>1){let t=e.indexOf(this.active()?.id??``);this.sub=e[(t+1)%e.length],this.sig=``}return}let t=/^Digit(\d)$/.exec(e.code);if(t){let n=+t[1];if(e.preventDefault(),e.ctrlKey||e.altKey)this.groups[n]=this.mine().map(e=>e.id);else if(e.shiftKey)this.groups[n]=[...new Set([...this.groups[n],...this.mine().map(e=>e.id)])];else{let e=(this.groups[n]=this.groups[n].filter(e=>this.g.get(e)??this.g.aboard(e))).filter(e=>this.g.get(e));if(!e.length)return;if(this.lastGroup.n===n&&performance.now()-this.lastGroup.t<400){let t=this.g.get(e[0]);this.v.cx=t.x/o,this.v.cz=t.y/o}this.lastGroup={n,t:performance.now()},this.select(e)}return}if(e.ctrlKey||e.metaKey||e.altKey)return;let n=wt.indexOf(e.code.replace(`Key`,``));if(/^Key.$/.test(e.code)&&n>=0){this.drawCards();let t=this.cards.find(e=>e.slot===n);t&&this.use(t,e.shiftKey)}}use(e,t){e.off?this.toast(e.off,!0):(ut(`click`),e.run(t))}types(){let e=new Map;for(let t of this.mine()){let n=this.g.data.defs[t.def];e.set(n.id,(n.kind===`building`?0:1e3)+(n.worker?0:200)+(n.abilities.length?100:0)+n.shards/10+n.ichor/5)}return[...e].sort((e,t)=>t[1]-e[1]).map(e=>e[0])}active(){let e=this.types();return e.length?this.g.data.byId[e.includes(this.sub)?this.sub:e[0]]:null}build(){let e=this.g,t=[],n=this.active();if(!n||this.me<0)return t;let r=this.me,i=e.players[r],a=this.mine(),o=a.filter(e=>e.def===n.idx),s=a.map(e=>e.id),c=t=>t.requires.filter(t=>!e.has(r,t)).map(t=>e.data.byId[t].name).join(`, `),l=(e,t=``)=>this.send({k:`order`,ids:s,o:e,ref:t}),u=(e,n,r,i,a,o=``,s=``,c)=>t.push({slot:e,art:r,name:i,tip:a,off:s,cost:c,run:()=>this.setMode({k:`target`,o:n,ref:o,label:i})});if(n.kind===`unit`)return this.mode.k===`menu`?(e.data.defs.filter(t=>t.race===n.race&&t.kind===`building`&&!t.morphOf&&!e.locked(r,t.id)).forEach((e,n)=>{let r=c(e);t.push({slot:n,art:this.art[e.id],name:e.name,tip:e.desc,cost:{s:e.shards,i:e.ichor,t:e.time/20},off:r?`Requires ${r}`:i.shards<e.shards?`Not enough shards`:i.ichor<e.ichor?`Not enough ichor`:``,run:()=>this.setMode({k:`build`,ref:e.id})})}),t.push({slot:14,art:vt(`cancel`),name:`Back`,tip:`Return to orders.`,run:()=>this.setMode({k:`none`})})):(a.some(t=>e.data.defs[t.def].weapons.length)&&u(5,`attack`,vt(`attack`),`Attack`,`Click an enemy to attack it, or the ground to advance and fight anything on the way.`),t.push({slot:6,art:vt(`stop`),name:`Stop`,tip:`Drop all orders.`,run:()=>this.send({k:`stop`,ids:s})}),n.speed&&(t.push({slot:7,art:vt(`hold`),name:`Hold position`,tip:`Stand still and fire at anything in range.`,run:()=>l(`hold`)}),u(8,`patrol`,vt(`patrol`),`Patrol`,`Walk back and forth, fighting on the way.`),u(9,`move`,vt(`move`),`Move`,`Go somewhere without stopping to fight.`)),n.bay&&(u(10,`unload`,vt(`unload`),`Unload`,`Click where to land. Everybody aboard gets off there.`,``,o.some(e=>e.riders.length)?``:`Nothing on board`),u(11,`fetch`,vt(`board`),`Pick up`,`Click one of your ground units to collect it. You can also select units and right-click this ship.`,``,o.some(t=>e.room(t)>0)?``:`No room on board`)),n.worker&&(t.push({slot:10,art:vt(`build`),name:`Build`,tip:n.race===`skarn`?`Choose a structure. The worker is consumed.`:n.race===`aelyth`?`Choose a structure. The worker only starts it.`:`Choose a structure. The worker stays until it is finished.`,run:()=>this.setMode({k:`menu`})}),u(11,`gather`,vt(`gather`),`Gather`,`Click shards or an ichor extractor.`),t.push({slot:12,art:vt(`return`),name:`Return cargo`,tip:`Carry resources back to base.`,run:()=>l(`return`)}),n.race===`covenant`&&u(13,`repair`,vt(`repair`),`Repair`,`Click a damaged machine or building.`)),n.abilities.forEach((r,a)=>{let s=e.data.ab[r],c=o.some(t=>e.canUse(t,r)),l=s.upgrade&&!i.ups[s.upgrade]&&(r!==`burrow`||n.id!==`lurkfang`)?`Research ${e.data.upById[s.upgrade].name} first`:``;if(r===`heal`){t.push({slot:a,art:vt(`heal`),name:s.name,tip:s.desc+` No order needed.`,on:!0,run:()=>{}});return}let d=s.energy?{s:0,i:0,u:s.energy/100}:void 0,f=c?s.energy&&!o.some(e=>e.energy>=s.energy||e.cloak)?`Not enough energy`:``:l||`Not available`;s.target===`none`?t.push({slot:a,art:vt(r),name:r===`siege`&&n.modeOf?`Pack up`:r===`burrow`&&o.every(e=>e.burrowed)?`Surface`:r===`cloak`&&o.every(e=>e.cloak)?`Drop cloak`:s.name,tip:s.desc,cost:d,off:f,run:()=>this.send({k:`order`,ids:o.map(e=>e.id),o:`cast`,ref:r})}):u(a,`cast`,vt(r),s.name,s.desc,r,f,d)})),t;if(!o[0].done)return t;let d=0,f=()=>{for(;t.some(e=>e.slot===d);)d++;return d};for(let a of e.data.defs){if(a.kind!==`unit`||a.modeOf||a.race!==n.race||e.locked(r,a.id)||!(n.race===`skarn`?n.main&&a.from.includes(`maw`):a.from.includes(n.id)))continue;let s=c(a),l=a.tech&&!o.some(e=>e.addon===`tech`),u=Math.min(i.cap,e.data.r.maxSupply)-i.used,f=s?`Requires ${s}`:l?`Requires a Tech Annex`:o.some(e=>e.powered)?n.race===`skarn`&&!o.some(e=>e.larvae)?`No larvae ready`:i.shards<a.shards?`Not enough shards`:i.ichor<a.ichor?`Not enough ichor`:a.supply&&u<a.supply*a.count?`Not enough supply: ${n.race===`skarn`?`hatch a Drifter`:`build a `+e.data.byId[x[n.race].supply].name}`:``:`No power: build a Focus Pylon nearby`;t.push({slot:d++,art:this.art[a.id],name:a.name,tip:a.desc+tn(a),cost:{s:a.shards,i:a.ichor,u:a.supply*a.count/2,t:a.time/20},off:f,run:e=>{for(let t=0;t<(e?5:1);t++)this.send({k:`train`,ids:o.map(e=>e.id),ref:a.id})}})}if(n.id===`gate`&&i.ups.rift_step)for(let t of[`sworn`,`strider`,`stormcaller`]){let n=e.data.byId[t],r=c(n);u(f(),`warp`,this.art[t],`Rift Step: ${n.name}`,`Place it in any power field. The gate then recharges.`,t,r?`Requires ${r}`:o.every(t=>t.warpCd>e.tick)?`Gates are recharging`:``,{s:n.shards,i:n.ichor,u:n.supply/2})}let p=e.data.defs.find(e=>e.morphOf===n.id);if(p&&!e.locked(r,p.id)){let e=c(p);t.push({slot:f(),art:this.art[p.id],name:`Evolve: ${p.name}`,tip:p.desc,cost:{s:p.shards,i:p.ichor,t:p.time/20},off:e?`Requires ${e}`:o.every(e=>e.morph>=0)?`Already evolving`:i.shards<p.shards?`Not enough shards`:i.ichor<p.ichor?`Not enough ichor`:``,run:()=>this.send({k:`evolve`,id:o.find(e=>e.morph<0).id,ref:p.id})})}if(n.addons&&!o.every(e=>e.addon||e.addonNext)){let n=e.data.r,r=o.find(e=>!e.addon&&!e.addonNext);d=Math.max(d,5);for(let[e,a,o,s,c]of[[`tech`,`Tech Annex`,`Unlocks advanced units here. One annex per building.`,n.addonTechShards,n.addonTechIchor],[`twin`,`Twin Annex`,`Trains two units at once. One annex per building.`,n.addonTwinShards,n.addonTwinIchor]])t.push({slot:f(),art:vt(e),name:a,tip:o,cost:{s,i:c,t:n.addonTime/20},off:r.prod.length?`Finish or cancel training first`:i.shards<s?`Not enough shards`:i.ichor<c?`Not enough ichor`:``,run:()=>this.send({k:`addon`,id:r.id,ref:e})})}if(n.kind===`building`){d>0&&d<5&&(d=5);for(let a of e.data.ups){if(a.race!==n.race||!a.at.includes(n.id)||e.locked(r,a.id))continue;let s=e.upgradeState(r,a.id);if(s.max)continue;let c=[...a.requires,...s.level?a.requires2??[]:[]].filter(t=>!e.has(r,t)).map(t=>e.data.byId[t].name).join(`, `),l=o.every(e=>e.research),u=e.data.byId[a.who[0]];t.push({slot:f(),art:u?this.art[u.id]+`|up`:vt(`up`),name:a.name+(a.levels>1?` ${s.level+1}`:``),tip:a.desc,cost:{s:s.cost.shards,i:s.cost.ichor,t:s.cost.time/20},off:e.inUse(r,a.id)?`Already being researched`:c?`Requires ${c}`:l?`This building is busy`:o.some(e=>e.powered)?i.shards<s.cost.shards?`Not enough shards`:i.ichor<s.cost.ichor?`Not enough ichor`:``:`No power: build a Focus Pylon nearby`,run:()=>this.send({k:`research`,id:o.find(e=>!e.research).id,ref:a.id})})}}for(let t of n.abilities){let n=e.data.ab[t];u(f(),`cast`,vt(t),n.name,n.desc,t,n.requires&&!e.has(r,n.requires)?`Requires ${e.data.byId[n.requires].name}`:o.some(e=>e.energy>=n.energy)?``:`Not enough energy`,{s:0,i:0,u:n.energy/100})}return(e.data.defs.some(e=>e.from.includes(n.id))||n.main)&&(t.some(e=>e.slot===14)||u(14,`rally`,vt(`rally`),`Rally point`,`New units go here. Right-clicking does the same.`)),t.filter(e=>e.slot<15)}drawCards(){this.cards=this.build();let e=this.cards.map(e=>`${e.slot}${e.name}${e.off??``}${e.cost?.s??``}`).join(`|`);if(e===this.sig)return;this.sig=e;let t=this.q.card;t.textContent=``,this.q.tip.classList.remove(`on`);for(let e=0;e<15;e++){let n=this.cards.find(t=>t.slot===e);if(!n){t.append(H(`div.cell`));continue}let[r,i]=n.art.split(`|`),a=H(`button.cell.act`+(n.off?`.off`:``),{"aria-label":`${n.name}. Key ${wt[e]}${n.off?`. `+n.off:``}`,onclick:e=>{this.use(n,e.shiftKey),e.currentTarget.blur(),this.touch&&(this.tip(n),clearTimeout(this.tipT),this.tipT=window.setTimeout(()=>this.q.tip.classList.remove(`on`),1800))},onmouseenter:()=>this.tip(n),onmouseleave:()=>this.q.tip.classList.remove(`on`)});a.innerHTML=(r.startsWith(`<`)?r:`<img src="${r}" alt="">`)+(i?`<span class="chev">${vt(`up`)}</span>`:``)+`<kbd>${wt[e]}</kbd>`,t.append(a)}}tipT=0;tip(e){let t=e.cost,n=this.q.tip;n.innerHTML=`<h4>${ht(e.name)}</h4>${t?`<p class="cost">${t.s?`<span class="s">${t.s} shards</span>`:``}${t.i?`<span class="i">${t.i} ichor</span>`:``}${t.u?`<span>${t.u} ${t.s||t.i?`supply`:`energy`}</span>`:``}${t.t?`<span>${Math.round(t.t)} s</span>`:``}</p>`:``}<p>${e.tip}</p>${e.off?`<p class="need">${ht(e.off)}</p>`:``}`,n.classList.add(`on`)}infoSig=``;drawInfo(){let e=this.g,t=this.ents(),n=this.q.info;if(!t.length){this.infoSig!==`none`&&(this.infoSig=`none`,n.innerHTML=`<p class="quiet">${this.touch?`Tap a unit to select it, then tap where it should go. Hold, then drag to select several.`:`Nothing selected. Drag a box over units, or click a building.`}</p>`);return}if(t.length>1){let r=this.active()?.id,i=`m`+r+t.map(t=>t.id+`:`+Math.floor(t.hp*8/e.D(t).hp)).join();if(i===this.infoSig)return;this.infoSig=i,n.textContent=``;let a=t.slice().sort((t,n)=>this.types().indexOf(e.data.defs[t.def]?.id)-this.types().indexOf(e.data.defs[n.def]?.id)||t.id-n.id),o=H(`div.many`);for(let t of a.slice(0,60)){let n=e.D(t),i=t.hp/n.hp;o.append(H(`button.mini1`+(n.id===r?`.act`:``),{title:n.name,onclick:e=>this.select(e.shiftKey?this.sel.filter(e=>e!==t.id):e.ctrlKey?a.filter(e=>e.def===t.def).map(e=>e.id):[t.id])},H(`img`,{src:this.art[n.id],alt:n.name}),H(`i`,{style:`width:${Math.round(i*100)}%;background:${i>.6?`#7dffa0`:i>.3?`#ffb13d`:`#ff4d5e`}`})))}n.append(H(`p.count`,null,`${t.length} selected`),o);return}let r=t[0];if(r.kind===`shards`||r.kind===`ichor`){let e=`<div class="one"><div><h3>${r.kind===`shards`?`Shard node`:`Ichor well`}</h3><p>${r.amount} ${r.kind} left</p>${r.kind===`shards`?`<p>${this.minerText(r)}</p>`:``}<p class="quiet">${r.kind===`shards`?`Right-click it with workers selected to gather. One works at a time.`:`Build an extractor on it first.`}</p></div></div>`;e!==this.infoSig&&(this.infoSig=e,n.innerHTML=e);return}let i=e.D(r),a=r.owner===this.me||this.me<0,s=e=>Math.ceil(e/100),c=e.players[r.owner],l=``,u=``;if(r.kind===`building`&&a){if(r.done||(l+=en(r.prog/i.time,`Under construction`)),r.addonNext&&(l+=en(1-r.addonT/e.data.r.addonTime,`Building annex`)),r.morph>=0&&(l+=en(1-r.morphT/e.data.defs[r.morph].time,`Evolving`)),r.research){let t=e.upgradeState(r.owner,r.research);l+=en(1-r.researchT/t.cost.time,`Researching `+e.data.upById[r.research].name)}if(r.prod.length&&(l+=`<div class="queue">${r.prod.slice(0,12).map((t,n)=>`<button data-slot="${n}" title="Cancel ${ht(e.data.defs[t.def].name)}"><img src="${this.art[e.data.defs[t.def].id]}" alt=""><i style="width:${Math.round(t.t/t.total*100)}%"></i></button>`).join(``)}</div>`),i.race===`skarn`&&i.main&&(l+=`<p>Larvae: ${r.larvae} of ${e.data.r.larvaMax}</p>`),r.powered||(l+=`<p class="need">No power. Build a Focus Pylon nearby.</p>`),i.extractor&&r.well&&(l+=`<p>${e.byId.get(r.well)?.amount??0} ichor left</p>${r.done?`<p>${this.minerText(r)}</p>`:``}`),i.main&&r.done){let t=this.crew(),n=0,i=0;for(let a of e.nodeEnts){if(a.dead)continue;let e=this.hall(a);e?.b.id!==r.id||e.gap>8||(n+=t.get(a.id)?.on??0,i+=this.useful(a,e))}i&&(u=`, ${n} of ${i} shard miners`)}r.addon&&(l+=`<p>${r.addon===`tech`?`Tech`:`Twin`} Annex fitted</p>`)}i.bay&&a&&(l+=`<p>${(i.bay-e.room(r))/2} of ${i.bay/2} supply aboard</p>${r.riders.length?`<div class="queue">${r.riders.map(t=>`<button data-rider="${t.id}" title="Unload ${ht(e.data.defs[t.def].name)} here"><img src="${this.art[e.data.defs[t.def].id]}" alt="${ht(e.data.defs[t.def].name)}"><i style="width:${Math.round(t.hp/e.D(t).hp*100)}%"></i></button>`).join(``)}</div>`:``}`),r.cargo&&a&&(l+=`<p>Carrying ${r.cargo} ${r.cargoK===1?`shards`:`ichor`}</p>`);let d=i.weapons.map(e=>`<li><b>${ht(e.name)}</b> ${Math.round(e.damage/100)}${e.hits>1?` x ${e.hits}`:``} ${e.type}, every ${(e.cooldown/20).toFixed(1)} s, range ${(e.range/o).toFixed(1)}, hits ${e.targets===`both`?`ground and air`:e.targets}</li>`).join(``),f=`<div class="one"><img class="port" src="${this.art[i.id]}" alt=""><div class="txt"><h3 style="color:${B(Te[c.color])}">${ht(i.name)}</h3><p class="vit"><span class="hp">${s(r.hp)} / ${s(i.hp)} health</span>${i.shield?`<span class="sh">${s(r.shield)} / ${s(i.shield)} shield</span>`:``}${i.energy?`<span class="en">${s(r.energy)} / ${s(i.energy)} energy</span>`:``}</p><p class="quiet">${Et(i.cls)}, ${i.armor/100} armor${r.kills?`, ${r.kills} kills`:``}${u}${a?``:`, ${ht(c.name)}`}</p>${r.kind===`unit`?l:``}${r.kind===`building`&&l||(d?`<ul>${d}</ul>`:`<p>${ht(i.desc)}</p>`)}</div></div>`;f!==this.infoSig&&(this.infoSig=f,n.innerHTML=f,n.querySelectorAll(`.queue button`).forEach(e=>e.onclick=()=>this.send(e.dataset.rider?{k:`order`,ids:[r.id],o:`unload`,x:r.x,y:r.y,id:+e.dataset.rider}:{k:`cancel`,id:r.id,slot:+e.dataset.slot})))}lines=[];lineT=0;goalSig=``;missionUi(e){let t=this.g.mission;if(!t)return;let n=Ct[t.def.id];if((this.lineT-=e)<=0){let e=this.lines.shift(),t=this.q.story;t.textContent=``,t.classList.toggle(`on`,!!e),e&&(t.append(H(`b`,null,e[0]),H(`p`,null,e[1])),this.lineT=3+e[1].length*.055)}let r=t.def.goals.filter(e=>t.open[e.id]!==void 0).map(e=>{let r=t.progress(e),i=t.done[e.id]!==void 0||e.k===`keep`&&this.g.over&&this.g.winner===0,a=i?``:e.k===`survive`?`${gt(r.of-r.n)} left`:e.k===`hold`&&r.n?`${r.n} of ${r.of} s`:e.k===`destroy`&&r.of>1?`${r.n} of ${r.of}`:``;return{ok:i,text:n.goals[e.id]+(e.bonus?` (optional)`:``),n:a}}),i=r.map(e=>e.ok+e.text+e.n).join(`|`);i!==this.goalSig&&(this.goalSig=i,this.q.goals.replaceChildren(H(`h4`,null,n.title),...r.map(e=>H(`p`+(e.ok?`.ok`:``),null,H(`i`,null,e.ok?`✓`:``),H(`span`,null,e.text),e.n?H(`b`,null,e.n):null))))}targets(){let e=this.g.mission;return e?e.def.goals.filter(t=>e.open[t.id]!==void 0&&e.done[t.id]===void 0).flatMap(t=>e.places(t).map(e=>({...e,keep:t.k===`keep`,bonus:!!t.bonus}))):[]}markers(){let e=this.o2;for(let t of this.targets()){if(Math.abs(t.x-this.v.cx)>40||Math.abs(t.y-this.v.cz)>22+t.r)continue;let n=t.keep?`#8dffae`:t.bonus?`#ece3cf`:`#ffb13d`,r=this.v.heightAt(t.x,t.y);if(t.r){e.strokeStyle=n,e.lineWidth=2,e.setLineDash([9,7]),e.beginPath();for(let n=0;n<=40;n++){let i=n/40*Math.PI*2,a=this.v.screen(t.x+Math.cos(i)*t.r,r+.05,t.y+Math.sin(i)*t.r);n?e.lineTo(a.x,a.y):e.moveTo(a.x,a.y)}e.stroke(),e.setLineDash([])}let i=this.v.screen(t.x,r+(t.keep?1.5:2.6),t.y),a=t.keep?7:11;e.fillStyle=n,e.strokeStyle=`#0a0714`,e.lineWidth=3,e.beginPath(),e.moveTo(i.x,i.y-a),e.lineTo(i.x+a*.7,i.y),e.lineTo(i.x,i.y+a),e.lineTo(i.x-a*.7,i.y),e.closePath(),e.stroke(),e.fill()}}toast(e,t=!1){t&&ut(`error`);let n=this.q.msgs;for(let t of n.children)t.textContent===e&&t.remove();for(n.append(H(`p`+(t?`.bad`:``),null,e));n.children.length>5;)n.firstChild.remove();let r=n.lastElementChild;setTimeout(()=>r.remove(),4500)}event(e){let t=this.g,n=e=>Math.max(-.8,Math.min(.8,(e/o-this.v.cx)/22)),r=(e,t)=>Math.max(0,1-Math.hypot(e/o-this.v.cx,t/o-this.v.cz)/30),i=(e,n)=>this.v.team<0||t.vis[this.v.team][Math.floor(n/1024)*t.map.w+Math.floor(e/1024)];switch(e.k){case`story`:{let t=Ct[this.g.mission.def.id].lines[e.id];t&&this.lines.push(t);break}case`goal`:ut(`done`);break;case`msg`:e.p===this.me&&this.toast(e.text,!0);break;case`fire`:{let a=t.byId.get(e.id);if(a&&i(a.x,a.y)){let i=t.data.defs[a.def];ut(`fire.${i.race}${i.weapons[e.wi]?.damage*i.weapons[e.wi]?.hits>2400?`.big`:``}`,r(a.x,a.y),n(a.x)),ft(.012*r(a.x,a.y))}break}case`die`:if(e.owner>=0&&i(e.x,e.y)){let i=t.data.defs[e.def];ut(i.kind===`building`||i.supply>=8?`boom`:`die.`+i.race,r(e.x,e.y),n(e.x))}break;case`boom`:i(e.x,e.y)&&ut(`boom`,r(e.x,e.y)*.45,n(e.x));break;case`chain`:ut(`chain`,r(e.pts[0],e.pts[1]),n(e.pts[0]));break;case`cast`:e.ref!==`heal`&&e.ref!==`repair`&&i(e.x,e.y)&&ut(e.ref===`storm`?`storm`:`cast`,r(e.x,e.y),n(e.x));break;case`deposit`:{let i=t.byId.get(e.id);i?.owner===this.me&&ut(`deposit`,r(i.x,i.y),n(i.x));break}case`hit`:{let n=t.byId.get(e.id);if(!n||n.owner!==this.me||this.me<0)break;let r=Math.hypot(n.x/o-this.v.cx,n.y/o-this.v.cz)>16;t.tick-this.alertT>200&&(this.alertT=t.tick,this.alertAt={x:n.x/o,z:n.y/o},this.pings.push({x:n.x/o,y:n.y/o,t:performance.now(),c:`#ff4d5e`}),r&&(this.toast(n.kind===`building`?`Your base is under attack`:this.g.data.defs[n.def].worker?`Your workers are under attack`:`Your forces are under attack`),ut(`alert`)));break}case`board`:case`land`:i(e.x,e.y)&&ut(`deposit`,r(e.x,e.y),n(e.x));break;case`built`:{let n=t.byId.get(e.id);n?.owner===this.me&&(this.toast(`${t.data.defs[n.def].name} ready`),ut(`done`),this.alertAt={x:n.x/o,z:n.y/o});break}case`research`:e.p===this.me&&(this.toast(`${t.data.upById[e.ref].name} complete`),ut(`done`));break;case`out`:this.toast(`${t.players[e.p].name} has been defeated`)}}frame(e){this.missionUi(e);let t=this.v,n=this.g,r=we.scroll/50*t.zoom*.95*e;if(!this.blocked){let e=this.keys,n=we.edge&&this.inside&&document.hasFocus()&&!this.drag?.on;(e.has(`ArrowLeft`)||n&&this.mx<=3)&&(t.cx-=r),(e.has(`ArrowRight`)||n&&this.mx>=innerWidth-4)&&(t.cx+=r),(e.has(`ArrowUp`)||n&&this.my<=3)&&(t.cz-=r),(e.has(`ArrowDown`)||n&&this.my>=innerHeight-4)&&(t.cz+=r)}this.sel.some(e=>!n.get(e))&&(this.sel=this.sel.filter(e=>n.get(e)),t.selected=new Set(this.sel));let i=n.players[this.me],a=document.elementFromPoint(this.mx,this.my)===t.canvas&&!this.touch&&!this.drag?.on?t.pick(this.mx,this.my):null;if(t.hover=a?.id??0,(this.mode.k===`none`||this.mode.k===`menu`)&&(t.canvas.style.cursor=a?`pointer`:``),i){this.q.s.textContent=String(i.shards),this.q.i.textContent=String(i.ichor),this.q.u.textContent=`${i.used/2} / ${i.cap/2}`,this.q.u.classList.toggle(`full`,i.used>=i.cap-1);let e=n.tick%10==0?this.idleList().length:Number(this.q.idle.dataset.n??0);String(e)!==this.q.idle.dataset.n&&(this.q.idle.dataset.n=String(e),this.q.idle.textContent=`${e} idle worker${e===1?``:`s`}`,this.q.idle.classList.toggle(`on`,e>0))}if(this.q.clock.textContent=gt(n.tick/20)+(this.host.speed?`  ${this.host.speed}`:``),this.mode.k===`build`){let e=t.toGround(this.mx,this.my),r=n.data.byId[this.mode.ref],i=this.spot(e.x,e.z,r.id);if(t.setGhost(r.id,i.x+r.w/2,i.y+r.h/2,!n.canPlace(this.me,r,i.x,i.y)),r.race===`aelyth`)for(let e of n.ents){let r=e.owner===this.me&&e.done?n.data.defs[e.def].power/o:0;if(r)for(let n=0;n<28;n++){let i=n/28*6.283,a=(n+1)/28*6.283;t.line(e.x/o+Math.cos(i)*r,e.y/o+Math.sin(i)*r,e.x/o+Math.cos(a)*r,e.y/o+Math.sin(a)*r,4172031)}}}for(let e of this.mine().slice(0,12))if(e.kind===`building`&&e.hasRally&&t.line(e.x/o,e.y/o,e.rx/o,e.ry/o,8378623),this.keys.has(`ShiftLeft`)&&e.kind===`unit`){let n=e.x/o,r=e.y/o;for(let i of e.orders){if(!i.x)continue;let e=i.k===`build`?1:o;t.line(n,r,i.x/e,i.y/e,i.k===`amove`||i.k===`attack`?0xff4d5e:8257440),n=i.x/e,r=i.y/e}}this.drawCards(),this.drawInfo(),this.bars(),(this.tickN=(this.tickN+1)%4)==0&&this.drawMini()}crew(){let e=new Map;for(let t of this.g.ents){if(t.dead||t.kind!==`unit`||this.me>=0&&t.owner!==this.me)continue;let n=t.orders[0];if(n?.k!==`gather`)continue;let r=e.get(n.id);r||e.set(n.id,r={on:0,busy:0}),r.on++,t.node===n.id&&r.busy++}return e}hall(e){let t=this.g,n=e.owner>=0?e.owner:this.me,r=null,i=e.kind===`shards`?1:2,a=e.kind===`shards`?.5:1;for(let s of t.ents){if(s.dead||s.kind!==`building`||!s.done||n>=0&&s.owner!==n)continue;let c=t.data.defs[s.def];if(!c.main)continue;let l=Math.max(0,Math.abs(s.x-e.x)/o-c.w/2-i),u=Math.max(0,Math.abs(s.y-e.y)/o-c.h/2-a),d=Math.hypot(l,u);(!r||d<r.gap)&&(r={b:s,gap:d})}return r}useful(e,t){let n=this.g,r=n.data.r,i=(e.kind===`shards`?r.shardTime:r.ichorTime)/20,a=t?n.data.defs[t.b.def].race:`covenant`,s=n.data.defs.find(e=>e.worker&&e.race===a),c=2*Math.max(.2,Math.min(12,t?.gap??4)-1.1)*o/(s.speed*20);return Math.max(1,Math.ceil((i+c)/i-.1))}minerText(e){let t=this.crew().get(e.id)??{on:0,busy:0},n=this.useful(e,this.hall(e));return`${t.on} of ${n} miners. ${t.on>n?`More than it can use.`:t.on<n?`Room for ${n-t.on} more.`:`Fully worked.`}`}miners(){if(!we.miners)return;let e=this.o2,t=this.g,n=this.crew();e.save(),e.textBaseline=`middle`,e.textAlign=`left`;let r=Math.round(Math.max(12,Math.min(17,360/this.v.zoom)));e.font=`600 ${r}px "Saira Condensed", sans-serif`;for(let i of this.v.visible){let a=i.e,o=a.kind===`building`&&t.data.defs[a.def].extractor;if(!(a.kind===`shards`||o&&a.done&&(this.me<0||a.owner===this.me)))continue;let s=n.get(a.id),c=this.hall(a),l=this.v.selected.has(a.id)||this.v.hover===a.id;if(!s&&!l&&(!c||c.gap>8))continue;let u=this.useful(a,c),d=s?.on??0,f=s?.busy??0,p=this.v.screen(i.x,this.v.heightAt(i.x,i.z),i.z+(o?1.15:.62)),m=`${d}/${u}`,h=e.measureText(m).width,g=r*.24,_=h+g*2+13,v=r+4,y=Math.round(p.x-_/2),b=Math.round(p.y-v/2);e.fillStyle=`rgba(10,7,20,.86)`,e.fillRect(y,b,_,v),e.fillStyle=o?`#b6f04a`:`#6fe3ff`,e.fillRect(y,b+v-2,Math.round(_*Math.min(1,d/u)),2);let x=y+g+4,S=b+v/2-1;e.beginPath(),e.moveTo(x,S-g*1.5),e.lineTo(x+g,S),e.lineTo(x,S+g*1.5),e.lineTo(x-g,S),e.closePath(),f?e.fill():(e.strokeStyle=e.fillStyle,e.lineWidth=1,e.stroke()),e.fillStyle=d>u?`#ff8a94`:`#ece3cf`,e.fillText(m,y+g*2+8,S+1)}e.restore()}tickN=0;bars(){let e=this.o2,t=this.g;if(e.clearRect(0,0,this.over.width,this.over.height),this.drag?.on){e.strokeStyle=`#7dffa0`,e.fillStyle=`rgba(125,255,160,.09)`,e.lineWidth=1.5;let t=this.mx-this.drag.x,n=this.my-this.drag.y;e.fillRect(this.drag.x,this.drag.y,t,n),e.strokeRect(this.drag.x,this.drag.y,t,n)}this.markers(),this.miners();for(let n of this.v.visible){let r=n.e;if(r.owner<0)continue;let i=t.D(r),a=this.v.selected.has(r.id);if(we.bars===`damaged`?!a&&r.id!==this.v.hover&&r.hp>=i.hp&&r.shield>=i.shield&&r.done:we.bars===`selected`&&!a&&r.id!==this.v.hover)continue;let s=i.kind===`building`?1.5:.55*i.look.scale*i.look.height+i.radius/o*.5,c=this.v.screen(n.x,n.y+s,n.z),l=Math.round((i.kind===`building`?i.w*.7:.45+i.radius/o*1.3)*(900/this.v.zoom)),u=Math.round(c.x-l/2),d=Math.round(c.y),f=(t,n)=>{e.fillStyle=`#0a0714`,e.fillRect(u-1,d-1,l+2,6),e.fillStyle=n,e.fillRect(u,d,Math.max(1,Math.round(l*Math.min(1,t))),4),d+=6};i.shield&&f(r.shield/i.shield,`#54c8ff`);let p=r.hp/i.hp;f(p,p>.6?`#7dffa0`:p>.3?`#ffb13d`:`#ff4d5e`),i.energy&&a&&f(r.energy/i.energy,`#c98aff`),i.bay&&r.owner===this.me&&(a||r.riders.length)&&f(1-t.room(r)/i.bay,`#7fd8ff`),r.done?r.prod[0]&&r.owner===this.me&&f(r.prod[0].t/r.prod[0].total,`#ece3cf`):f(r.prog/i.time,`#ece3cf`)}}drawMini(){let e=this.m2,t=this.g,n=t.map,r=220/Math.max(n.w,n.h),i=(220-n.w*r)/2,a=(220-n.h*r)/2,s=this.v.team;if(e.fillStyle=`#0a0714`,e.fillRect(0,0,220,220),e.drawImage(this.miniBg,0,0),s>=0){let o=this.fogImg??=new ImageData(n.w,n.h),c=t.vis[s],l=t.seen[s];for(let e=0;e<c.length;e++)o.data[e*4+3]=c[e]?0:l[e]?120:235;let u=this.fogC??=Object.assign(document.createElement(`canvas`),{width:n.w,height:n.h});u.getContext(`2d`).putImageData(o,0,0),e.drawImage(u,i,a,n.w*r,n.h*r)}let c=(t,n,s)=>{e.fillStyle=s,e.fillRect(i+t.x/o*r-n/2,a+t.y/o*r-n/2,n,n)};if(s>=0)for(let e of t.memory[s].values())c(e,5,B(Te[t.players[e.owner].color]));for(let e of t.ents)e.dead||(e.owner<0?(s<0||t.seen[s][t.cell(e)])&&c(e,3,e.kind===`shards`?`#6fe3ff`:`#b6f04a`):s>=0&&!t.visibleTo(s,e)||c(e,e.kind===`building`?5:2.5,this.v.selected.has(e.id)?`#ffffff`:B(Te[t.players[e.owner].color])));e.strokeStyle=`#ece3cf`,e.lineWidth=1.5;let l=this.v.zoom*.31*this.v.cam.aspect,u=this.v.zoom*.4;e.beginPath(),e.moveTo(i+(this.v.cx-l*1.25)*r,a+(this.v.cz-u*1.15)*r),e.lineTo(i+(this.v.cx+l*1.25)*r,a+(this.v.cz-u*1.15)*r),e.lineTo(i+(this.v.cx+l*.85)*r,a+(this.v.cz+u*.75)*r),e.lineTo(i+(this.v.cx-l*.85)*r,a+(this.v.cz+u*.75)*r),e.closePath(),e.stroke();for(let t of this.targets()){let n=i+t.x*r,o=a+t.y*r;e.fillStyle=t.keep?`#8dffae`:t.bonus?`#ece3cf`:`#ffb13d`,e.strokeStyle=`#0a0714`,e.lineWidth=2,e.beginPath(),e.moveTo(n,o-6),e.lineTo(n+4.5,o),e.lineTo(n,o+6),e.lineTo(n-4.5,o),e.closePath(),e.stroke(),e.fill()}let d=performance.now();this.pings=this.pings.filter(e=>d-e.t<3e3);for(let t of this.pings)e.strokeStyle=t.c,e.lineWidth=2,e.beginPath(),e.arc(i+t.x*r,a+t.y*r,4+(d-t.t)%800/60,0,7),e.stroke()}fogImg=null;fogC=null},Et=e=>e[0].toUpperCase()+e.slice(1),en=(e,t)=>`<div class="prog"><i style="width:${Math.round(e*100)}%"></i><span>${ht(t)}, ${Math.round(e*100)}%</span></div>`,tn=e=>{let t=e.weapons[0];return`<br><span class="quiet">${e.hp/100}${e.shield?` + ${e.shield/100} shield`:``} health, ${e.cls}${t?`. ${Math.round(t.damage/100)}${t.hits>1?`x`+t.hits:``} ${t.type}, hits ${t.targets===`both`?`ground and air`:t.targets}`:``}</span>`},nn={necropolis:[`#3a3862`,`#5a5690`,`#7a75b8`],blightmire:[`#26443a`,`#3d6350`,`#5c8a66`],reliquary:[`#6a6498`,`#8d86bb`,`#b0a9dc`],forge:[`#45363c`,`#665058`,`#8a6c74`]};function rn(e,t,n=!1){let r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`),a=t/Math.max(e.w,e.h),o=(t-e.w*a)/2,s=(t-e.h*a)/2,c=nn[e.world]??nn.necropolis;for(let t=0;t<e.h;t++)for(let n=0;n<e.w;n++){let r=t*e.w+n,l=e.flags[r];i.fillStyle=l===`#`?`#15112a`:l===`~`?e.world===`forge`?`#c8420f`:e.world===`blightmire`?`#2f8a4a`:`#141033`:l===`r`?c[2]:c[+e.height[r]]??c[0],i.fillRect(o+n*a,s+t*a,a+.5,a+.5)}if(n){for(let t of e.shards)i.fillStyle=`#6fe3ff`,i.fillRect(o+t.x*a,s+t.y*a,2*a+1,a+1);for(let t of e.wells)i.fillStyle=`#b6f04a`,i.fillRect(o+t.x*a,s+t.y*a,4*a,2*a);e.starts.forEach((e,t)=>{let n=o+(e.x+2)*a,r=s+(e.y+1.5)*a,c=Math.max(6,4*a);i.fillStyle=`#0a0714`,i.beginPath(),i.arc(n,r,c+1.5,0,7),i.fill(),i.fillStyle=`#ffb13d`,i.beginPath(),i.arc(n,r,c,0,7),i.fill(),i.fillStyle=`#0a0714`,i.font=`700 ${Math.round(c*1.5)}px "Saira Condensed"`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(String(t+1),n,r+1)})}return r}var an=`umbral.replays`,on=()=>{try{return JSON.parse(localStorage.getItem(an)??`[]`)}catch{return[]}},sn=e=>{let t=on();t.splice(e,1),localStorage.setItem(an,JSON.stringify(t))},U=Math.round,cn=class{def;open={};done={};held={};failed=``;tags={};due;hunters=[];g;lock;constructor(e,t){let n=mn.find(e=>e.id===t);if(!n)throw Error(`Unknown mission: `+t);this.g=e,this.def=n,this.lock=new Set(n.lock),this.due=n.triggers.map(()=>-1)}locked(e,t){return e===0&&this.lock.has(t)}neutral(e){return this.def.neutral?.includes(e)===!0}begin(){for(let e of this.def.start)this.act(e);this.reveal()}alive(e){return(this.tags[e]??[]).map(e=>this.g.get(e)??this.g.aboard(e)).filter(e=>!!e)}progress(e){if(e.k===`survive`)return{n:Math.min(e.sec,Math.floor((this.g.tick-(this.open[e.id]??this.g.tick))/20)),of:e.sec};if(e.k===`hold`)return{n:Math.min(e.sec,Math.floor((this.held[e.id]??0)/20)),of:e.sec};if(e.k===`destroy`){let t=this.tags[e.tag]?.length??0;return{n:t-this.alive(e.tag).length,of:t}}return{n:this.done[e.id]===void 0?0:1,of:1}}places(e){return e.k===`reach`||e.k===`hold`?[e.area]:e.k===`survive`?[]:this.alive(e.tag).map(e=>({x:e.x/o,y:e.y/o,r:0}))}reveal(){for(let e of this.def.goals)this.open[e.id]===void 0&&(!e.after||(e.after===`all`?this.def.goals.every(t=>t===e||t.bonus||t.k===`keep`||this.done[t.id]!==void 0):this.done[e.after]!==void 0))&&(this.open[e.id]=this.g.tick)}inside(e,t){return this.g.ents.some(n=>!n.dead&&n.kind===`unit`&&u(n.x-e.x*1024,n.y-e.y*1024)<=e.r*1024&&t(n))}met(e,t){let n=this.g,r=n.players[0].team;switch(e.k){case`reach`:return this.inside(e.area,t=>t.owner===0&&!n.data.defs[t.def].bay&&(!e.tag||this.tags[e.tag]?.includes(t.id)===!0));case`hold`:return this.inside(e.area,e=>e.owner===0&&!n.data.defs[e.def].worker&&!n.data.defs[e.def].bay)&&!this.inside(e.area,e=>e.owner>=0&&n.players[e.owner].team!==r&&!n.flying(e))&&(this.held[e.id]=(this.held[e.id]??0)+t),(this.held[e.id]??0)>=e.sec*20;case`survive`:return n.tick-this.open[e.id]>=e.sec*20;case`destroy`:return!!this.tags[e.tag]?.length&&!this.alive(e.tag).length;case`keep`:return!1}}tick(e){let t=this.g,n=this.def;for(let e of n.goals)e.k===`keep`&&e.until&&this.done[e.until]!==void 0&&this.done[e.id]===void 0&&(this.done[e.id]=t.tick);for(let e of n.goals)if(e.k===`keep`&&this.done[e.id]===void 0&&this.open[e.id]!==void 0&&this.tags[e.tag]?.length&&!this.alive(e.tag).length)return this.failed=e.id,this.foe();if(!t.ents.some(e=>!e.dead&&e.owner===0&&(n.bare.includes(0)?e.kind===`unit`&&(!t.data.defs[e.def].bay||e.riders.length>0):e.kind===`building`)))return this.failed=`all`,this.foe();for(let r of n.goals)this.open[r.id]!==void 0&&this.done[r.id]===void 0&&this.met(r,e)&&(this.done[r.id]=t.tick,t.events.push({k:`goal`,id:r.id}));return this.reveal(),n.triggers.forEach((e,n)=>{if(this.due[n]!==-2){if(e.until&&this.done[e.until]!==void 0)this.due[n]=-2;else{if(this.due[n]===-1){let r=e.on,i=`sec`in r?r.sec*20:`open`in r?this.open[r.open]:`goal`in r?this.done[r.goal]:this.inside(r.enter,e=>e.owner===0)?t.tick:void 0;if(i===void 0)return;this.due[n]=i+(e.delay??0)*20}if(!(t.tick<this.due[n])){for(let t of e.acts)this.act(t);this.due[n]=e.every?this.due[n]+e.every*20:-2}}}}),t.tick%100==0&&this.hunt(),n.goals.every(e=>e.bonus||e.k===`keep`||this.done[e.id]!==void 0)?t.players[0].team:-1}foe(){let e=this.g.players[0].team;return this.g.players.find(t=>t.team!==e).team}hunt(){this.hunters=this.hunters.filter(e=>this.g.get(e)??this.g.aboard(e));for(let e of this.hunters){let t=this.g.get(e);if(!t||t.orders.length||t.target)continue;let n=null,r=1/0,i=this.def.isles&&!this.g.flying(t),a=i?this.isle(t):0;for(let e of this.g.ents){if(e.dead||!this.g.enemies(t.owner,e.owner)||i&&(this.g.flying(e)||this.isle(e)!==a))continue;let s=u(e.x-t.x,e.y-t.y)+(e.kind===`building`?0:30*o);s<r&&(r=s,n=e)}n&&(t.orders=[this.g.ord(`amove`,{x:n.x,y:n.y})])}}isle(e){let t=this.g.nav,n=this.g.cell(e);return t.components()[n]||t.components()[Math.max(0,t.nearest(n%this.g.map.w,Math.floor(n/this.g.map.w)))]}act(e){let t=this.g;switch(e.do){case`say`:t.events.push({k:`story`,id:e.id});return;case`gift`:t.players[e.p].shards+=e.shards,t.players[e.p].ichor+=e.ichor;return;case`join`:for(let t of this.alive(e.tag))t.owner=e.p,t.orders=[],t.target=0;return;case`build`:for(let t of e.of){let n=this.raise(t,e.p,e.x,e.y);n&&e.tag&&(this.tags[e.tag]??=[]).push(n.id)}return;case`drop`:{let n=t.data.byId[e.ship],r=t.ents.find(t=>!t.dead&&t.owner===e.p&&t.def===n.idx&&!t.orders.length&&!t.riders.length)??t.spawnUnit(n,e.p,e.x*1024,e.y*1024);for(let[n,i]of e.of)for(let a=0;a<i;a++){let i=t.spawnUnit(t.data.byId[n],e.p,r.x,r.y);e.p&&this.hunters.push(i.id),t.stow(i,r)}r.orders=[t.ord(`unload`,{x:e.to[0]*o,y:e.to[1]*o}),t.ord(`move`,{x:e.x*o,y:e.y*o})];return}case`units`:{let n=this.cells(e.x,e.y,e.of.reduce((e,[,t])=>e+t,0)),r=0;for(let[i,a]of e.of)for(let s=0;s<a;s++){let a=n[r++%Math.max(1,n.length)];if(!a)return;let s=t.spawnUnit(t.data.byId[i],e.p,a.x*o+o/2,a.y*o+o/2);e.tag&&(this.tags[e.tag]??=[]).push(s.id),e.hunt&&this.hunters.push(s.id)}e.hunt&&this.hunt()}}}cells(e,t,n){let r=[];for(let i=0;i<14&&r.length<n;i++)for(let a=t-i;a<=t+i;a++)for(let o=e-i;o<=e+i;o++)Math.max(Math.abs(a-t),Math.abs(o-e))===i&&r.length<n&&a>0&&o>0&&a<this.g.map.h-1&&o<this.g.map.w-1&&this.g.nav.open(o,a)&&r.push({x:o,y:a});return r}raise(e,t,n,r){let i=this.g,a=i.data.byId[e],o=i.map.w,s=i.map.h;for(let e=0;e<14;e++)for(let c=r-e;c<=r+e;c++)for(let l=n-e;l<=n+e;l++){if(Math.max(Math.abs(c-r),Math.abs(l-n))!==e)continue;let u=l>1&&c>1&&l+a.w<o-1&&c+a.h<s-1;for(let e=c-1;e<=c+a.h&&u;e++)for(let t=l-1;t<=l+a.w;t++)if(!i.ter.build[e*o+t]||i.nav.block[e*o+t]){u=!1;break}if(u)return i.addBuilding(a,t,l,c,!0)}return null}sum(){let e=this.hunters.length,t=t=>{e=Math.imul(e,31)+t>>>0};for(let e of this.def.goals)t(this.open[e.id]??-1),t(this.done[e.id]??-1),t(this.held[e.id]??0);for(let e of this.due)t(e);return e}},ln=(e,t,n=0)=>({race:e,team:0,name:`You`,color:t,ai:null,start:n}),un=(e,t,n,r,i=0)=>({race:e,team:t,name:n,color:r,ai:null,start:i}),W=(e,t,n,r,i={})=>({do:`units`,p:e,x:t,y:n,of:r,...i}),dn=(e,t,n,r,i)=>({do:`build`,p:e,x:t,y:n,of:r,...i?{tag:i}:{}}),G=e=>({do:`say`,id:e});function fn(e,t,n,r,i,a){let o=new se(e,t,n,r,!1);o.mirror=!1,o.flag(0,0,n,r,`~`,0);for(let[e,t,n,r]of i)o.flag(e,t,n,r,`.`,4);for(let[e,t,n,r]of a)o.flag(e,t,n,r,`#`,+(n>2&&r>2));return o}var pn=(e,t,n,r,i,a)=>({do:`drop`,p:e,ship:t,of:n,x:r,y:i,to:a}),mn=[{id:`bell`,map:function(){let e=new se(`Gravelight Descent`,`necropolis`,96,64,!1);e.mirror=!1,e.flag(0,41,74,3,`#`,0).flag(22,20,74,3,`#`,0);for(let[t,n,r,i]of[[20,45,3,6],[20,57,3,6],[46,50,4,4],[66,44,3,5],[66,56,3,7],[62,23,3,6],[62,36,3,5],[44,30,5,3],[24,23,3,8],[38,1,3,6],[38,14,3,6],[62,8,4,4]])e.flag(t,n,r,i,`#`,0);return e.flag(30,56,8,5,`~`,1).flag(76,1,4,4,`~`,1).flag(50,14,6,4,`~`,1).flag(8,25,5,5,`~`,1),e.m.starts.push({x:6,y:52},{x:84,y:8}),e.done()}(),seed:11,bare:[0,1,2],lock:[],players:[ln(`covenant`,0),un(`skarn`,1,`Skarn`,3),un(`covenant`,0,`Stranded`,5)],start:[W(0,9,52,[[`warden`,10]]),W(0,6,52,[[`chirurgeon`,1]],{tag:`kord`}),W(1,32,48,[[`ripper`,5]]),W(1,56,52,[[`ripper`,7],[`spitter`,1]]),W(2,91,59,[[`cinderguard`,2],[`chirurgeon`,1]],{tag:`lost`}),W(1,82,58,[[`ripper`,5]]),W(2,90,30,[[`warden`,6],[`bulwark`,2]],{tag:`crew`}),W(1,82,32,[[`ripper`,6],[`spitter`,1]]),W(1,52,28,[[`ripper`,6],[`spitter`,2]]),W(1,32,34,[[`ripper`,7]]),W(1,10,12,[[`ripper`,5],[`spitter`,1]]),W(1,46,9,[[`ripper`,5],[`maulworm`,1]]),dn(1,70,12,[`barb`]),W(1,70,8,[[`spitter`,2]]),dn(2,84,7,[`sanctorum`],`tower`)],goals:[{id:`kord`,k:`keep`,tag:`kord`},{id:`crew`,k:`reach`,area:{x:90,y:30,r:6}},{id:`lost`,k:`reach`,area:{x:91,y:59,r:5},bonus:!0},{id:`tower`,k:`reach`,tag:`kord`,area:{x:85,y:11,r:6},after:`crew`},{id:`ring`,k:`survive`,sec:75,after:`tower`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{enter:{x:34,y:50,r:10}},acts:[G(`first`)]},{on:{goal:`lost`},acts:[{do:`join`,tag:`lost`,p:0},G(`lost`)]},{on:{goal:`crew`},acts:[{do:`join`,tag:`crew`,p:0},G(`crew`)]},{on:{enter:{x:16,y:16,r:10}},acts:[G(`see`)]},{on:{goal:`tower`},acts:[G(`ring`)]},{on:{goal:`tower`},delay:6,acts:[W(1,60,5,[[`ripper`,6]],{hunt:!0})]},{on:{goal:`tower`},delay:24,acts:[G(`answer`),W(1,60,5,[[`ripper`,6],[`spitter`,2]],{hunt:!0})]},{on:{goal:`tower`},delay:48,acts:[W(1,60,5,[[`ripper`,6],[`maulworm`,1]],{hunt:!0})]}]},{id:`vigil`,map:ce[0],seed:12,bare:[1],lock:[`skydock`,`engine`,`sanctorum`,`crypt`,`spike`,`gravehawk`,`censer`,`thunderhead`,`basilica`,`duskblade`,`pallbearer`],players:[ln(`covenant`,0),un(`skarn`,1,`Skarn`,3)],start:[{do:`gift`,p:0,shards:150,ichor:0},dn(0,20,18,[`muster`,`cell`]),dn(0,14,23,[`sentinel`]),W(0,16,21,[[`warden`,5]]),dn(1,58,34,[`warren`],`nest`),dn(1,56,38,[`barb`,`barb`,`barb`]),W(1,57,36,[[`ripper`,10],[`spitter`,4]])],goals:[{id:`dawn`,k:`survive`,sec:600},{id:`nest`,k:`destroy`,tag:`nest`,bonus:!0}],triggers:[{on:{sec:1},acts:[G(`land`)]},{on:{sec:70},acts:[G(`scent`)]},{on:{sec:100},acts:[W(1,48,70,[[`ripper`,4]],{hunt:!0})]},{on:{sec:165},acts:[W(1,48,70,[[`ripper`,7]],{hunt:!0})]},{on:{sec:230},acts:[W(1,48,70,[[`ripper`,8],[`spitter`,1]],{hunt:!0})]},{on:{sec:300},acts:[W(1,48,70,[[`ripper`,8],[`spitter`,2]],{hunt:!0})]},{on:{sec:370},acts:[G(`half`),W(1,48,70,[[`ripper`,8],[`maulworm`,2]],{hunt:!0})]},{on:{sec:435},acts:[W(1,48,70,[[`ripper`,9],[`spitter`,3]],{hunt:!0})]},{on:{sec:500},acts:[G(`last`),W(1,48,70,[[`ripper`,9],[`spitter`,3],[`maulworm`,1]],{hunt:!0})]},{on:{sec:550},acts:[W(1,48,70,[[`ripper`,10],[`spitter`,3],[`maulworm`,1]],{hunt:!0})]},{on:{sec:215},until:`nest`,acts:[G(`nest`)]},{on:{goal:`nest`},acts:[G(`burned`)]},{on:{sec:260},every:90,until:`nest`,acts:[W(1,58,40,[[`ripper`,3]],{hunt:!0})]}]},{id:`hunger`,map:ce[1],seed:13,bare:[1],lock:[`throne`,`cathedral`,`womb`,`broodmother`,`rotcaller`,`behemoth`,`plaguewing`],players:[ln(`skarn`,3,1),un(`covenant`,1,`Iron Covenant`,0)],start:[{do:`gift`,p:0,shards:150,ichor:0},dn(0,76,76,[`pit`]),W(0,76,79,[[`ripper`,8],[`drifter`,1]]),dn(1,60,58,[`cell`,`muster`,`sentinel`],`o1`),W(1,61,61,[[`warden`,5]]),dn(1,40,38,[`cell`,`foundry`,`sentinel`,`spike`],`o2`),W(1,42,41,[[`warden`,7],[`cinderguard`,1]]),dn(1,17,48,[`cell`,`vault`,`sentinel`,`sentinel`],`o3`),W(1,20,46,[[`warden`,7],[`bulwark`,1],[`chirurgeon`,1]]),dn(1,14,12,[`bastion`],`heart`),dn(1,14,21,[`sentinel`,`sentinel`,`spike`,`muster`]),W(1,16,23,[[`warden`,9],[`bulwark`,2],[`cinderguard`,2],[`chirurgeon`,1]])],goals:[{id:`o1`,k:`destroy`,tag:`o1`},{id:`o2`,k:`destroy`,tag:`o2`},{id:`o3`,k:`destroy`,tag:`o3`},{id:`heart`,k:`destroy`,tag:`heart`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{sec:170},acts:[G(`hunted`)]},{on:{sec:180},every:100,until:`o1`,acts:[W(1,58,64,[[`warden`,4]],{hunt:!0})]},{on:{sec:300},every:120,until:`heart`,acts:[W(1,14,30,[[`warden`,6],[`outrider`,1]],{hunt:!0})]},{on:{sec:600},every:120,until:`heart`,acts:[W(1,14,30,[[`warden`,6],[`bulwark`,2],[`chirurgeon`,1]],{hunt:!0})]},{on:{goal:`o1`},acts:[G(`taste`),{do:`gift`,p:0,shards:200,ichor:75}]},{on:{goal:`o2`},acts:[G(`learn`),{do:`gift`,p:0,shards:200,ichor:100}]},{on:{goal:`o3`},acts:[G(`light`),{do:`gift`,p:0,shards:250,ichor:150}]}]},{id:`choir`,map:ce[2],seed:14,bare:[1,2],neutral:[2],lock:[`beacon`,`eidolon`,`nullship`,`time_lock`],players:[ln(`aelyth`,1),un(`skarn`,1,`Skarn`,3),un(`aelyth`,0,`Silent shrines`,5)],start:[{do:`gift`,p:0,shards:150,ichor:50},dn(0,21,12,[`pylon`,`gate`,`pylon`]),W(0,18,20,[[`sworn`,3],[`strider`,2]]),dn(2,32,40,[`pylon`],`s1`),dn(2,80,8,[`pylon`],`s2`),dn(2,48,78,[`pylon`],`s3`),W(1,34,43,[[`ripper`,10],[`spitter`,3]]),W(1,76,12,[[`ripper`,12],[`spitter`,6]]),dn(1,76,14,[`barb`,`barb`]),W(1,46,74,[[`ripper`,12],[`spitter`,5],[`maulworm`,2]]),dn(1,46,82,[`barb`,`barb`])],goals:[{id:`s1`,k:`hold`,area:{x:33,y:41,r:6},sec:30},{id:`s2`,k:`hold`,area:{x:81,y:9,r:6},sec:30},{id:`s3`,k:`hold`,area:{x:49,y:79,r:6},sec:30},{id:`veil`,k:`survive`,sec:120,after:`all`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{goal:`s1`},acts:[G(`s1`),{do:`join`,tag:`s1`,p:0}]},{on:{goal:`s2`},acts:[G(`s2`),{do:`join`,tag:`s2`,p:0}]},{on:{goal:`s3`},acts:[G(`s3`),{do:`join`,tag:`s3`,p:0}]},{on:{sec:210},every:120,until:`veil`,acts:[W(1,50,30,[[`ripper`,7],[`spitter`,1]],{hunt:!0})]},{on:{sec:570},every:120,until:`veil`,acts:[W(1,50,30,[[`ripper`,6],[`spitter`,4],[`maulworm`,1]],{hunt:!0})]},{on:{open:`veil`},acts:[G(`veil`)]},{on:{open:`veil`},delay:15,every:45,until:`veil`,acts:[W(1,40,26,[[`ripper`,8],[`spitter`,4]],{hunt:!0})]}]},{id:`lantern`,map:ce[7],seed:15,bare:[1,4],lock:[],players:[ln(`covenant`,0),un(`aelyth`,0,`The Choir`,1),un(`skarn`,1,`Eastern brood`,3,1),un(`skarn`,1,`Western brood`,3,3),un(`skarn`,1,`The Hunger`,4)],start:[{do:`gift`,p:0,shards:250,ichor:50},dn(0,20,18,[`muster`,`cell`]),W(0,16,21,[[`warden`,6],[`chirurgeon`,1]]),dn(1,63,62,[`beacon`],`lantern`),dn(1,63,58,[`pylon`,`lance`,`lance`,`lance`,`lance`]),dn(1,63,67,[`pylon`,`lance`,`lance`,`lance`]),W(1,63,66,[[`sworn`,8],[`strider`,8],[`revenant`,2]]),dn(4,109,106,[`barb`,`barb`,`barb`,`spore`]),W(4,110,104,[[`ripper`,18],[`spitter`,11],[`maulworm`,5]]),dn(4,17,106,[`barb`,`barb`,`barb`,`spore`]),W(4,17,104,[[`ripper`,18],[`spitter`,11],[`maulworm`,5]])],goals:[{id:`lantern`,k:`keep`,tag:`lantern`},{id:`east`,k:`destroy`,tag:`main2`},{id:`west`,k:`destroy`,tag:`main3`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{sec:230},acts:[G(`coming`)]},{on:{sec:240},every:120,until:`west`,acts:[W(4,50,90,[[`ripper`,6],[`spitter`,1]],{hunt:!0})]},{on:{sec:300},every:120,until:`east`,acts:[W(4,78,90,[[`ripper`,6],[`spitter`,1]],{hunt:!0})]},{on:{sec:720},every:90,until:`west`,acts:[W(4,50,90,[[`spitter`,5],[`maulworm`,3]],{hunt:!0})]},{on:{sec:760},every:90,until:`east`,acts:[W(4,78,90,[[`spitter`,5],[`maulworm`,3]],{hunt:!0})]},{on:{sec:390},acts:[G(`mass`)]},{on:{sec:430},until:`west`,acts:[W(4,50,90,[[`ripper`,14],[`spitter`,7],[`maulworm`,2]],{hunt:!0})]},{on:{sec:430},until:`east`,acts:[W(4,78,90,[[`ripper`,14],[`spitter`,7],[`maulworm`,2]],{hunt:!0})]},{on:{goal:`east`},acts:[G(`east`)]},{on:{goal:`west`},acts:[G(`west`)]}]},{id:`ferry`,map:function(){let e=fn(`The Drowned Quarter`,`necropolis`,96,64,[[2,40,21,21],[34,38,23,22],[28,4,23,21],[68,33,25,27],[66,4,27,20]],[[42,44,3,4],[50,52,3,3],[36,10,4,3],[76,42,4,3],[84,52,3,4],[74,12,3,4]]);return e.m.starts.push({x:6,y:50},{x:84,y:8}),e.done()}(),seed:16,bare:[0,1,2],lock:[],isles:!0,players:[ln(`covenant`,0),un(`skarn`,1,`Skarn`,3),un(`covenant`,0,`Survivors`,5)],start:[W(0,12,49,[[`warden`,11]]),W(0,8,49,[[`chirurgeon`,1]],{tag:`kord`}),W(0,14,45,[[`ferryman`,2]],{tag:`ships`}),W(2,51,44,[[`warden`,6],[`chirurgeon`,1]],{tag:`crew`}),W(1,40,54,[[`ripper`,7],[`spitter`,1]]),W(2,32,8,[[`bulwark`,2]],{tag:`guns`}),W(1,44,18,[[`ripper`,6],[`spitter`,2]]),dn(2,86,40,[`cell`],`archive`),W(2,89,41,[[`warden`,6],[`chirurgeon`,1]],{tag:`keepers`}),W(1,74,52,[[`ripper`,6],[`spitter`,2]]),W(1,80,38,[[`ripper`,5]]),dn(1,80,48,[`barb`]),dn(2,86,9,[`sanctorum`],`light`),W(1,78,14,[[`ripper`,5],[`spitter`,1]]),dn(1,82,18,[`barb`])],goals:[{id:`kord`,k:`keep`,tag:`kord`},{id:`ships`,k:`keep`,tag:`ships`,until:`light`},{id:`crew`,k:`reach`,area:{x:51,y:44,r:6}},{id:`guns`,k:`reach`,area:{x:32,y:8,r:6},bonus:!0},{id:`archive`,k:`reach`,tag:`kord`,area:{x:86,y:43,r:6},after:`crew`},{id:`light`,k:`reach`,tag:`kord`,area:{x:87,y:13,r:6},after:`archive`},{id:`ring`,k:`survive`,sec:60,after:`light`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{sec:14},acts:[G(`board`)]},{on:{goal:`crew`},acts:[{do:`join`,tag:`crew`,p:0},W(0,53,48,[[`ferryman`,1]],{tag:`ships`}),G(`crew`)]},{on:{goal:`guns`},acts:[{do:`join`,tag:`guns`,p:0},G(`guns`)]},{on:{goal:`archive`},acts:[{do:`join`,tag:`keepers`,p:0},dn(2,89,44,[`sentinel`]),G(`archive`)]},{on:{goal:`archive`},delay:40,acts:[G(`wings`),W(1,60,30,[[`shrieker`,1]],{hunt:!0})]},{on:{goal:`light`},acts:[G(`light`)]},{on:{goal:`light`},delay:5,acts:[pn(1,`gullet`,[[`ripper`,6]],58,24,[76,20])]},{on:{goal:`light`},delay:25,acts:[G(`names`),W(1,60,30,[[`shrieker`,1]],{hunt:!0}),pn(1,`gullet`,[[`ripper`,5],[`spitter`,1]],58,24,[76,20])]}]},{id:`carry`,map:function(){let e=fn(`The Lamplit Shoals`,`blightmire`,112,96,[[2,50,52,44],[6,6,27,25],[66,56,32,32],[60,4,48,38]],[[28,58,4,3],[44,66,3,4],[16,14,3,3],[80,66,4,3],[74,18,4,4],[92,30,4,3]]);return e.base(13,66,`W`,`N`,!0).base(36,78,`S`,`E`),e.m.starts.push({x:84,y:16}),e.done()}(),seed:17,bare:[1],lock:[],isles:!0,players:[ln(`skarn`,3),un(`covenant`,1,`Iron Covenant`,0)],start:[{do:`gift`,p:0,shards:200,ichor:100},dn(0,24,66,[`pit`,`roost`]),W(0,22,74,[[`ripper`,10],[`drifter`,1]]),W(0,20,62,[[`gullet`,2]]),dn(1,18,18,[`cell`,`muster`,`sentinel`,`sentinel`],`o1`),W(1,20,21,[[`warden`,9],[`cinderguard`,2],[`chirurgeon`,1]]),dn(1,82,72,[`cell`,`foundry`,`sentinel`,`spike`],`o2`),W(1,80,74,[[`warden`,12],[`cinderguard`,4],[`bulwark`,2],[`chirurgeon`,2]]),dn(1,84,16,[`bastion`],`heart`),dn(1,82,22,[`sentinel`,`sentinel`,`spike`,`muster`,`skydock`]),W(1,80,26,[[`warden`,20],[`bulwark`,4],[`cinderguard`,5],[`chirurgeon`,4],[`pallbearer`,2]])],goals:[{id:`o1`,k:`destroy`,tag:`o1`},{id:`o2`,k:`destroy`,tag:`o2`},{id:`heart`,k:`destroy`,tag:`heart`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{sec:25},acts:[G(`mouths`)]},{on:{sec:205},acts:[G(`hunted`)]},{on:{sec:200},every:130,until:`o1`,acts:[pn(1,`ferryman`,[[`warden`,5]],24,20,[22,54])]},{on:{sec:400},every:140,until:`o2`,acts:[pn(1,`ferryman`,[[`warden`,6],[`chirurgeon`,1]],84,62,[46,74])]},{on:{sec:640},every:150,until:`heart`,acts:[pn(1,`ferryman`,[[`bulwark`,2],[`warden`,4]],88,30,[40,62]),W(1,84,30,[[`gravehawk`,1]],{hunt:!0})]},{on:{goal:`o1`},acts:[G(`names`),{do:`gift`,p:0,shards:250,ichor:150}]},{on:{goal:`o2`},acts:[G(`voices`),{do:`gift`,p:0,shards:250,ichor:200}]}]},{id:`voices`,map:function(){let e=fn(`Throat of the World`,`forge`,128,112,[[2,2,52,44],[6,68,28,28],[90,5,32,28],[62,50,60,57]],[[28,30,4,3],[44,24,3,4],[16,78,3,3],[104,12,3,4],[78,62,5,4],[104,72,4,5],[80,92,5,3]]);return e.base(13,14,`W`,`N`,!0).base(37,12,`N`,`E`),e.m.starts.push({x:92,y:78}),e.done()}(),seed:18,bare:[1,2],neutral:[2],lock:[],isles:!0,players:[ln(`aelyth`,1),un(`skarn`,1,`The Hunger`,4),un(`aelyth`,0,`Silent shrines`,5)],start:[{do:`gift`,p:0,shards:250,ichor:100},dn(0,22,14,[`pylon`,`gate`,`pylon`,`core`,`forgeworks`]),dn(0,24,28,[`pylon`,`lance`,`lance`]),W(0,20,22,[[`sworn`,3],[`strider`,3]]),W(0,24,26,[[`pilgrim`,2]]),dn(2,18,86,[`pylon`],`v1`),W(1,20,82,[[`ripper`,10],[`spitter`,4]]),dn(1,24,86,[`barb`]),dn(2,108,18,[`pylon`],`v2`),W(1,104,20,[[`ripper`,10],[`spitter`,5],[`maulworm`,2]]),dn(1,102,16,[`barb`,`spore`]),dn(1,94,80,[`throne`],`first`),dn(1,90,74,[`barb`,`barb`,`spore`,`spore`,`pit`,`venom`]),W(1,90,78,[[`ripper`,22],[`spitter`,14],[`maulworm`,6],[`behemoth`,2]])],goals:[{id:`v1`,k:`hold`,area:{x:19,y:87,r:6},sec:25},{id:`v2`,k:`hold`,area:{x:109,y:19,r:6},sec:25},{id:`first`,k:`destroy`,tag:`first`,after:`all`}],triggers:[{on:{sec:1},acts:[G(`wake`)]},{on:{goal:`v1`},acts:[G(`v1`),{do:`join`,tag:`v1`,p:0}]},{on:{goal:`v2`},acts:[G(`v2`),{do:`join`,tag:`v2`,p:0}]},{on:{open:`first`},delay:7,acts:[G(`marr`),pn(0,`ferryman`,[[`warden`,8]],56,2,[30,24]),{do:`gift`,p:0,shards:400,ichor:200}]},{on:{sec:240},every:140,until:`first`,acts:[pn(1,`gullet`,[[`ripper`,8]],66,56,[44,36])]},{on:{sec:620},every:150,until:`first`,acts:[pn(1,`gullet`,[[`spitter`,4],[`maulworm`,1]],66,56,[26,38]),W(1,66,52,[[`shrieker`,1]],{hunt:!0})]}]}],hn=(e,t=`You`)=>{let n=mn.find(t=>t.id===e);return{map:n.map,seed:n.seed,mission:e,players:n.players.map((e,n)=>n?{...e}:{...e,name:t})}},gn=Math.floor(o*.14),_n=(e,t,n,r,i,a)=>({id:e,kind:t,def:n,owner:r,x:i,y:a,hp:1,shield:0,energy:0,dead:!1,orders:[],fx:0,fy:1,moving:!1,wx:0,wy:0,wt:0,stuck:0,bestD:0,cd:[0,0],target:0,lastHit:-9999,lastHitBy:0,tx:0,ty:0,done:!0,prog:0,builder:0,prod:[],larvae:0,larvaT:0,addon:``,addonNext:``,addonT:0,research:``,researchT:0,morph:-1,morphT:0,rx:0,ry:0,rid:0,hasRally:!1,powered:!0,warpCd:0,well:0,cargo:0,cargoK:0,mineT:0,node:0,amount:0,busy:0,burrowed:!1,cloak:!1,modeT:0,modeTo:``,stim:0,slow:0,slowPct:0,stasis:0,psn:0,psnT:0,psnBy:-1,summon:0,abCd:0,reveal:0,kills:0,born:0,riders:[]}),vn=class{data;map;ter;nav;bases;tick=0;rng;players=[];ents=[];byId=new Map;projs=[];zones=[];nextId=1;vis=[];det=[];seen=[];memory=[];blight;events=[];over=!1;winner=-1;ais=[];mission=null;setup;nodeEnts=[];wellEnts=[];hx=0;hy=0;head;next=new Int32Array;px=new Int32Array;py=new Int32Array;boarding=[];landing=[];circles=[];occ;constructor(e,t){this.setup=e,this.data=function(e){let t=e.defs.map((e,t)=>({...e,idx:t,look:e.look,time:Math.max(1,U(e.time*20)),supply:U(e.supply*2),provides:U(e.provides*2),bay:U(e.bay*2),hp:U(e.hp*100),shield:U(e.shield*100),armor:U(e.armor*100),radius:U(e.radius*o),speed:U(e.speed*o/20),sight:U(e.sight),energy:U(e.energy*100),regen:U(e.regen*100/2),power:U(e.power*o),blight:U(e.blight),clsI:fe.indexOf(e.cls),weapons:e.weapons.map(e=>({...e,damage:U(e.damage*100),cooldown:Math.max(1,U(e.cooldown*20)),range:U(e.range*o),minRange:U(e.minRange*o),splash:U(e.splash*o),splash2:U(e.splash*o)**2,poison:U(e.poison*100/2),poisonTime:U(e.poisonTime*20),projSpeed:Math.max(20,U(e.projSpeed*o/20))}))})),n=Object.create(null);for(let e of t)n[e.id]=e;let r=Object.create(null);for(let t of e.abilities)r[t.id]={...t,energy:U(t.energy*100),range:U(t.range*o),radius:U(t.radius*o),duration:U(t.duration*20),cooldown:U(t.cooldown*20)};let i=Object.create(null),a=e.upgrades.map(e=>({...e,time:U(e.time*20)}));for(let e of a)i[e.id]=e;let s=e.rules,c={...s,maxSupply:s.maxSupply*2,shardTime:U(s.shardTime*20),ichorTime:U(s.ichorTime*20),shieldRegen:U(s.shieldRegen*100/2),shieldDelay:U(s.shieldDelay*20),energyRegen:U(s.energyRegen*100/2),larvaTime:U(s.larvaTime*20),repairRate:U(s.repairRate*100/20),addonTime:U(s.addonTime*20),warpTime:U(s.warpTime*20)},l=Object.create(null);for(let e of t)if(e.kind===`building`){let n=[e.idx],r=e.id;for(;;){let e=t.find(e=>e.morphOf===r);if(!e)break;n.push(e.idx),r=e.id}l[e.id]=n}return{bal:e,defs:t,byId:n,ab:r,ups:a,upById:i,matrix:de.map(e=>fe.map(t=>s.matrix[e][t])),r:c,satisfies:l}}(t),this.map=e.map,this.ter=ie(e.map),this.nav=new re(this.map.w,this.map.h,this.ter.walk),this.bases=ae(this.map,this.ter),this.rng=new a(e.seed);let n=this.map.w*this.map.h;this.blight=new Uint8Array(n),this.occ=new Uint8Array(n),this.hx=(this.map.w>>1)+1,this.hy=(this.map.h>>1)+1,this.head=new Int32Array(this.hx*this.hy);for(let e=0;e<=20;e++){let t=[];for(let n=-e;n<=e;n++){let r=l(e*e+e-n*n);t.push(n,r)}this.circles.push(t)}let r=this.data.r;for(let e of this.map.shards){let t=_n(this.nextId++,`shards`,-1,-1,e.x*o+o,e.y*o+o/2);t.tx=e.x,t.ty=e.y,t.amount=r.shardNode,this.add(t),this.nodeEnts.push(t),this.nav.setBlock(this.rect(t),!0)}for(let e of this.map.wells){let t=_n(this.nextId++,`ichor`,-1,-1,e.x*o+2*o,e.y*o+o);t.tx=e.x,t.ty=e.y,t.amount=r.ichorNode,this.add(t),this.wellEnts.push(t),this.nav.setBlock(this.rect(t),!0)}let i=Math.max(...e.players.map(e=>e.team))+1;for(let e=0;e<i;e++)this.vis.push(new Uint8Array(n)),this.det.push(new Uint8Array(n)),this.seen.push(new Uint8Array(n)),this.memory.push(new Map);e.mission&&(this.mission=new cn(this,e.mission)),e.players.forEach((t,n)=>{let i={i:n,race:t.race,team:t.team,name:t.name,color:t.color,ai:t.ai,shards:e.rich?5e3:r.startShards,ichor:e.rich?5e3:r.startIchor,used:0,cap:0,out:!1,ups:{},stats:this.data.defs.slice(),count:[],making:[],gathered:0,spent:0,killed:0,lost:0,made:0,graph:[],built:{}};if(this.players.push(i),this.mission?.def.bare.includes(n))return;let a=this.map.starts[t.start],s=x[t.race],c=this.addBuilding(this.data.byId[s.main],n,a.x,a.y,!0);c.larvae=t.race===`skarn`?r.larvaMax:0,this.mission&&(this.mission.tags[`main`+n]=[c.id]);let l=0,d=0,f=0;for(let e of this.nodeEnts)u(e.x-c.x,e.y-c.y)<12288&&(l+=e.x,d+=e.y,f++);let p=f?Math.floor(l/f):c.x,m=f?Math.floor(d/f):c.y,h=this.nodeEnts.filter(e=>u(e.x-c.x,e.y-c.y)<12*o).sort((e,t)=>u(e.x-c.x,e.y-c.y)-u(t.x-c.x,t.y-c.y)||e.id-t.id);for(let e=0;e<r.startWorkers;e++){let t=this.spawnNear(this.data.byId[s.worker],n,c,p,m);t&&h.length&&(t.orders=[this.ord(`gather`,{id:h[e%h.length].id})])}t.race===`skarn`&&this.spawnUnit(this.data.byId[s.supply],n,c.x+3*o,c.y-3*o)}),this.mission?.begin(),this.recount(),this.spreadBlight(),this.look(),e.players.forEach((t,n)=>{t.ai&&this.ais.push(new M(this,n,t.ai,e.seed+n*7919>>>0))})}ord(e,t={}){return{k:e,x:0,y:0,id:0,ref:``,sx:0,sy:0,...t}}add(e){this.ents.push(e),this.byId.set(e.id,e)}D(e){return e.owner>=0?this.players[e.owner].stats[e.def]:this.data.defs[e.def]}get(e){let t=this.byId.get(e);return t&&!t.dead?t:void 0}rect(e){if(e.kind===`shards`)return{x:e.tx,y:e.ty,w:2,h:1};if(e.kind===`ichor`)return{x:e.tx,y:e.ty,w:4,h:2};let t=this.data.defs[e.def];return{x:e.tx,y:e.ty,w:t.w,h:t.h}}aboard(e){for(let t of this.ents)for(let n of t.riders)if(n.id===e)return n}size(e){return Math.max(1,this.data.defs[e.def].supply)}room(e){let t=this.data.defs[e.def].bay;for(let n of e.riders)t-=this.size(n);return t}portable(e){let t=this.data.defs[e.def];return e.kind===`unit`&&!t.fly&&!t.bay&&t.speed>0}canRide(e,t){return this.portable(e)&&!e.dead&&!t.dead&&e.id!==t.id&&e.owner===t.owner&&!e.burrowed&&!e.modeT&&e.summon<=this.tick&&e.stasis<=this.tick&&t.stasis<=this.tick&&t.kind===`unit`&&this.room(t)>=this.size(e)}cell(e){return Math.floor(e.y/o)*this.map.w+Math.floor(e.x/o)}team(e){return e<0?-1:this.players[e].team}enemies(e,t){return e>=0&&t>=0&&this.players[e].team!==this.players[t].team&&!(this.mission&&(this.mission.neutral(e)||this.mission.neutral(t)))}flying(e){return e.kind===`unit`&&this.data.defs[e.def].fly}hidden(e){return e.kind===`unit`&&(e.burrowed||e.cloak||this.data.defs[e.def].cloaked)&&e.reveal<=this.tick}visibleTo(e,t){if(t.owner>=0&&this.players[t.owner].team===e)return!0;if(t.kind===`unit`){let n=this.cell(t);return this.vis[e][n]===1&&(!this.hidden(t)||this.det[e][n]===1)}let n=this.rect(t),r=this.vis[e];for(let e=n.y;e<n.y+n.h;e++)for(let t=n.x;t<n.x+n.w;t++)if(r[e*this.map.w+t])return!0;return!1}targetable(e,t){return!!t&&!t.dead&&t.stasis<=this.tick&&this.visibleTo(e,t)}gap(e,t){let n=e.kind===`unit`?this.data.defs[e.def].radius:0;return e.kind!==`unit`&&t.kind===`unit`?this.gap(t,e):t.kind===`unit`?Math.max(0,u(e.x-t.x,e.y-t.y)-n-this.data.defs[t.def].radius):this.gapRect(e.x,e.y,this.rect(t),n)}gapRect(e,t,n,r){let i=Math.max(n.x*o-e,0,e-(n.x+n.w)*o),a=Math.max(n.y*o-t,0,t-(n.y+n.h)*o);return Math.max(0,u(i,a)-r)}has(e,t){let n=this.players[e].count;for(let e of this.data.satisfies[t]??[])if(n[e]>0)return!0;return!1}locked(e,t){return!!this.mission&&this.mission.locked(e,t)}techOk(e,t){if(this.mission&&this.mission.locked(e,t.id))return!1;for(let n of t.requires)if(!this.has(e,n))return!1;return!0}abilityOk(e,t){let n=this.data.ab[t];return!n||n.upgrade&&!this.players[e].ups[n.upgrade]?!1:!n.requires||this.has(e,n.requires)}canUse(e,t){return this.data.defs[e.def].abilities.includes(t)&&(this.abilityOk(e.owner,t)||t===`burrow`&&this.data.defs[e.def].id===`lurkfang`)}upgradeState(e,t){let n=this.data.upById[t],r=this.players[e].ups[t]??0,i=n.requires.every(t=>this.has(e,t));return r>0&&n.requires2&&!n.requires2.every(t=>this.has(e,t))&&(i=!1),{level:r,ok:i,max:r>=n.levels,cost:{shards:U(n.shards*(1+.75*r)),ichor:U(n.ichor*(1+.75*r)),time:U(n.time*(1+.15*r))}}}inUse(e,t){return this.ents.some(n=>!n.dead&&n.owner===e&&n.research===t)}say(e,t){this.events.push({k:`msg`,p:e,text:t})}pay(e,t,n){let r=this.players[e];return r.shards<t?(this.say(e,`Not enough shards`),!1):r.ichor<n?(this.say(e,`Not enough ichor`),!1):(r.shards-=t,r.ichor-=n,r.spent+=t+n,!0)}refund(e,t,n,r=100){let i=this.players[e];i.shards+=Math.floor(t*r/100),i.ichor+=Math.floor(n*r/100)}spawnUnit(e,t,n,r){let i=_n(this.nextId++,`unit`,e.idx,t,n,r),a=this.players[t].stats[e.idx];return i.hp=a.hp,i.shield=a.shield,i.energy=Math.floor(a.energy/4),i.born=this.tick,i.fy=1,this.add(i),this.events.push({k:`born`,id:i.id}),i}spawnNear(e,t,n,r,i){let a=this.rect(n);if(e.fly)return this.spawnUnit(e,t,n.x,(a.y+a.h)*o);let s=-1,c=1/0;for(let e=0;e<5&&s<0;e++)for(let t=a.y-1-e;t<=a.y+a.h+e;t++)for(let n=a.x-1-e;n<=a.x+a.w+e;n++){if(!this.nav.open(n,t))continue;let e=n*o+o/2,a=t*o+o/2,l=u(e-r,a-i);for(let t of this.near(e,a,o))t.kind===`unit`&&!this.flying(t)&&u(t.x-e,t.y-a)<512&&(l+=3*o);l<c&&(c=l,s=t*this.map.w+n)}if(s<0)return null;let l=s%this.map.w;return this.spawnUnit(e,t,l*o+o/2+this.nextId%5*30-60,Math.floor(s/this.map.w)*o+o/2)}addBuilding(e,t,n,r,i){let a=_n(this.nextId++,`building`,e.idx,t,n*o+e.w*o/2,r*o+e.h*o/2),s=this.players[t].stats[e.idx];if(a.tx=n,a.ty=r,a.done=i,a.born=this.tick,a.hp=i?s.hp:Math.max(100,Math.floor(s.hp/10)),a.shield=i?s.shield:Math.floor(s.shield/10),a.energy=Math.floor(s.energy/4),e.extractor)for(let e of this.wellEnts)e.tx===n&&e.ty===r&&(a.well=e.id);this.add(a);let c=this.rect(a);this.nav.setBlock(c,!0);for(let e of this.ents)!e.dead&&e.kind===`unit`&&!this.flying(e)&&e.x>=c.x*1024&&e.y>=c.y*1024&&e.x<(c.x+c.w)*1024&&e.y<(c.y+c.h)*1024&&this.eject(e);return i||this.events.push({k:`placed`,id:a.id}),a}eject(e){let t=this.nav.nearest(Math.floor(e.x/o),Math.floor(e.y/o));t>=0&&(e.x=t%this.map.w*o+o/2,e.y=Math.floor(t/this.map.w)*o+o/2,e.wt=0)}powered(e,t,n){for(let r of this.ents)if(!r.dead&&r.kind===`building`&&r.done&&r.owner===e){let e=this.data.defs[r.def].power;if(e&&u(r.x-t,r.y-n)<=e)return!0}return!1}canPlace(e,t,n,r,i=0){let a=this.map.w;if(n<1||r<1||n+t.w>=a||r+t.h>=this.map.h)return`Out of bounds`;if(t.extractor){let e=this.wellEnts.find(e=>e.tx===n&&e.ty===r);return e?this.ents.some(t=>!t.dead&&t.kind===`building`&&t.well===e.id)?`That well is taken`:``:`Place this on an ichor well`}let s=this.seen[this.players[e].team];for(let e=r;e<r+t.h;e++)for(let r=n;r<n+t.w;r++){let n=e*a+r;if(!s[n])return`Unexplored ground`;if(!this.ter.build[n])return`Cannot build on this terrain`;if(this.nav.block[n])return`Something is in the way`;if(t.race===`skarn`&&!t.main&&!this.blight[n])return`Needs blight`;if(t.race!==`skarn`&&this.blight[n])return`Cannot build on blight`}if(t.main){for(let e of this.nodeEnts)if(!e.dead&&n<e.tx+5&&n+4>e.tx-3&&r<e.ty+4&&r+3>e.ty-3)return`Too close to resources`;for(let e of this.wellEnts)if(n<e.tx+7&&n+4>e.tx-3&&r<e.ty+5&&r+3>e.ty-3)return`Too close to resources`}if(t.race===`aelyth`&&!t.main&&!t.power&&!this.powered(e,n*1024+t.w*1024/2,r*1024+t.h*1024/2))return`Needs a power field`;for(let a of this.near((n+t.w/2)*o,(r+t.h/2)*o,4*o))if(a.kind===`unit`&&a.id!==i&&!this.flying(a)&&this.enemies(e,a.owner)&&a.x>n*1024&&a.y>r*1024&&a.x<(n+t.w)*1024&&a.y<(r+t.h)*1024)return`Something is in the way`;return``}apply(e){let t=this.players[e.p];if(!t||t.out||this.over)return;let n=e.p,r=e=>{let t=this.get(e);return t&&t.owner===n?t:void 0},i=e=>Array.isArray(e)?e.slice(0,400).map(r).filter(e=>!!e):[],a=(e,t)=>Number.isFinite(e)?d(Math.floor(e),0,t):0;switch(e.k){case`leave`:for(let e of this.ents)!e.dead&&e.owner===n&&this.kill(e,0);return;case`stop`:for(let t of i(e.ids))t.kind===`unit`&&(this.release(t),t.orders=[],t.target=0);return;case`order`:return this.order(n,i(e.ids),e.o,a(e.x,this.map.w*o-1),a(e.y,this.map.h*o-1),Number(e.id)||0,String(e.ref??``),!!e.q);case`train`:{let r=this.data.byId[e.ref];if(!r||r.kind!==`unit`||r.modeOf)return;let a=i(e.ids).filter(e=>this.canTrain(e,r));if(!a.length)return;if(!this.techOk(n,r))return this.say(n,`Missing a required building`);a.sort((e,t)=>(r.race===`skarn`?t.larvae-e.larvae:e.prod.length-t.prod.length)||e.id-t.id);let o=a[0];if(r.race===`skarn`?o.larvae<1:o.prod.length>=5)return this.say(n,r.race===`skarn`?`No larvae ready`:`Queue is full`);if(r.supply&&t.used+r.supply*r.count>Math.min(t.cap,this.data.r.maxSupply))return this.say(n,t.cap>=this.data.r.maxSupply?`Supply limit reached`:`Not enough supply`);if(!this.pay(n,r.shards,r.ichor))return;r.race===`skarn`&&(o.larvae--,t.used+=r.supply*r.count),o.prod.push({def:r.idx,t:+(r.race===`skarn`),total:r.time});return}case`warp`:{let r=this.data.byId[e.ref];if(!r||!t.ups.rift_step||r.race!==`aelyth`||!r.from.includes(`gate`)||!this.techOk(n,r))return;let s=i(e.ids).find(e=>this.canTrain(e,r)&&e.warpCd<=this.tick&&!e.prod.length);if(!s)return this.say(n,`No Rift Gate is ready`);let c=a(e.x,this.map.w*o-1),l=a(e.y,this.map.h*o-1);if(!this.powered(n,c,l)||!this.nav.open(Math.floor(c/1024),Math.floor(l/1024)))return this.say(n,`Needs open ground in a power field`);if(t.used+r.supply>Math.min(t.cap,this.data.r.maxSupply))return this.say(n,`Not enough supply`);if(!this.pay(n,r.shards,r.ichor))return;let u=this.spawnUnit(r,n,c,l);u.summon=this.tick+this.data.r.warpTime,t.used+=r.supply,s.warpCd=this.tick+r.time,t.made++,t.built[r.id]=(t.built[r.id]??0)+1;return}case`cancel`:{let t=r(e.id);if(!t||t.kind!==`building`)return;let i=a(e.slot,50);if(!t.done){let e=this.data.defs[t.def];this.refund(n,e.shards,e.ichor,75),this.kill(t,0);return}if(t.prod.length){let e=t.prod[Math.min(i,t.prod.length-1)],r=this.data.defs[e.def];t.prod.splice(t.prod.indexOf(e),1),this.refund(n,r.shards,r.ichor),r.race===`skarn`&&t.larvae++;return}if(t.research){let e=this.upgradeState(n,t.research);this.refund(n,e.cost.shards,e.cost.ichor),t.research=``;return}if(t.morph>=0){let e=this.data.defs[t.morph];this.refund(n,e.shards,e.ichor),t.morph=-1;return}if(t.addonNext){let e=this.data.r;this.refund(n,t.addonNext===`tech`?e.addonTechShards:e.addonTwinShards,t.addonNext===`tech`?e.addonTechIchor:e.addonTwinIchor),t.addonNext=``}return}case`research`:{let t=r(e.id),i=this.data.upById[e.ref];if(!t||!i||!t.done||!t.powered||t.research||t.morph>=0||!i.at.includes(this.data.defs[t.def].id)||this.inUse(n,i.id)||this.locked(n,i.id))return;let a=this.upgradeState(n,i.id);if(a.max)return;if(!a.ok)return this.say(n,`Missing a required building`);if(!this.pay(n,a.cost.shards,a.cost.ichor))return;t.research=i.id,t.researchT=a.cost.time;return}case`evolve`:{let t=r(e.id),i=this.data.byId[e.ref];if(!t||!i||!t.done||t.morph>=0||t.research||i.morphOf!==this.data.defs[t.def].id)return;if(!this.techOk(n,i))return this.say(n,`Missing a required building`);if(!this.pay(n,i.shards,i.ichor))return;t.morph=i.idx,t.morphT=i.time;return}case`addon`:{let t=r(e.id),i=this.data.r;if(!t||!t.done||!this.data.defs[t.def].addons||t.addon||t.addonNext||t.prod.length||e.ref!==`tech`&&e.ref!==`twin`||this.locked(n,e.ref)||!this.pay(n,e.ref===`tech`?i.addonTechShards:i.addonTwinShards,e.ref===`tech`?i.addonTechIchor:i.addonTwinIchor))return;t.addonNext=e.ref,t.addonT=i.addonTime;return}case`rally`:for(let t of i(e.ids))t.kind===`building`&&(t.rx=a(e.x,this.map.w*o-1),t.ry=a(e.y,this.map.h*o-1),t.rid=this.get(e.id)?.id??0,t.hasRally=!0)}}canTrain(e,t){let n=this.data.defs[e.def];return e.kind!==`building`||!e.done||!e.powered||e.addonNext||t.tech&&e.addon!==`tech`?!1:t.race===`skarn`?!!n.main&&n.race===`skarn`&&t.from.includes(`maw`):t.from.includes(n.id)}release(e){if(e.node){let t=this.byId.get(e.node);t&&t.busy===e.id&&(t.busy=0),e.node=0}e.mineT=0}order(e,t,n,r,i,a,s,c){let d=this.get(a),f=t.filter(e=>e.kind===`unit`||n===`cast`&&e.kind===`building`);if(!f.length)return;if(n===`cast`){let t=this.data.ab[s];if(!t)return;let n=f.filter(e=>this.canUse(e,s)&&e.summon<=this.tick&&e.stasis<=this.tick);if(!n.length)return;if(t.target===`none`){for(let e of n)this.castSelf(e,s);return}let o=n.filter(e=>e.energy>=t.energy&&e.abCd<=this.tick);if(!o.length)return this.say(e,`Not enough energy`);if(o=o.sort((e,t)=>+(e.orders[0]?.k===`cast`)-(t.orders[0]?.k===`cast`)||u(e.x-r,e.y-i)-u(t.x-r,t.y-i)||e.id-t.id).slice(0,1),o[0].kind===`building`){s===`scan`&&(o[0].energy-=t.energy,this.zones.push({k:`scan`,x:r,y:i,r:t.radius,until:this.tick+t.duration,power:0,owner:e}),this.events.push({k:`cast`,ref:s,x:r,y:i,id:o[0].id}),this.look());return}if(t.target===`unit`&&!d)return;this.give(o[0],this.ord(`cast`,{x:r,y:i,id:a,ref:s}),c);return}if(n===`build`){let t=this.data.byId[s];if(!t||t.kind!==`building`||t.morphOf)return;let n=Math.floor(r/o),a=Math.floor(i/o),l=f.filter(e=>this.data.defs[e.def].worker&&this.data.defs[e.def].race===t.race).sort((e,t)=>+!!e.orders.some(e=>e.k===`build`||e.k===`construct`)-!!t.orders.some(e=>e.k===`build`||e.k===`construct`)||u(e.x-r,e.y-i)-u(t.x-r,t.y-i)||e.id-t.id)[0];if(!l)return;if(!this.techOk(e,t))return this.say(e,`Missing a required building`);let d=this.canPlace(e,t,n,a,l.id);if(d)return this.say(e,d);if(this.players[e].shards<t.shards)return this.say(e,`Not enough shards`);if(this.players[e].ichor<t.ichor)return this.say(e,`Not enough ichor`);this.give(l,this.ord(`build`,{x:n,y:a,ref:s}),c);return}if(n===`unload`&&!(f=f.filter(e=>e.riders.length>0&&(!a||e.riders.some(e=>e.id===a)))).length)return a?void 0:this.say(e,`Nothing on board`);if(n===`fetch`){if(!d||d.owner!==e||!this.portable(d))return;let t=f.filter(e=>this.data.defs[e.def].bay&&this.room(e)>=this.size(d)).sort((e,t)=>u(e.x-d.x,e.y-d.y)-u(t.x-d.x,t.y-d.y)||e.id-t.id)[0];if(!t)return this.say(e,`No room on board`);this.give(t,this.ord(`fetch`,{id:a}),c);return}if(n===`board`){if(!(f=f.filter(e=>this.portable(e))).length||!d||d.owner!==e||!this.data.defs[d.def].bay)return;let t=this.room(d);if(t<1)return this.say(e,`No room on board`);let n=f.sort((e,t)=>u(e.x-d.x,e.y-d.y)-u(t.x-d.x,t.y-d.y)||e.id-t.id).filter(e=>{let n=this.size(e);return n>t?!1:(t-=n,!0)}),r=d.orders.every(e=>e.k===`fetch`);for(let e of n)this.give(e,this.ord(`board`,{id:a}),c);n.length<f.length&&this.say(e,`Not everyone fits`),r&&!c&&n.slice(0,16).forEach((e,t)=>this.give(d,this.ord(`fetch`,{id:e.id}),t>0));return}n!==`attack`||d&&this.enemies(e,d.owner)&&this.targetable(this.team(e),d)||(n=`amove`),n!==`gather`||d&&(d.kind===`shards`||d.kind===`ichor`||d.kind===`building`&&d.owner===e&&this.data.defs[d.def].extractor)||(n=`move`),n===`follow`&&!d&&(n=`move`);let p=f.length,m=0,h=0;for(let e of f)m+=e.x,h+=e.y;m=Math.floor(m/p),h=Math.floor(h/p);let g=0;for(let e of f)g=Math.max(g,u(e.x-m,e.y-h));let _=Math.floor(l(p*100)*o/12)+o,v=g<_*2;f.forEach((t,o)=>{let u=this.data.defs[t.def],f=n;if(n!==`gather`&&n!==`repair`&&n!==`return`||u.worker||(f=`move`),n===`construct`||n===`return`&&!t.cargo)return;if(f===`repair`&&(!d||d.owner<0||this.enemies(e,d.owner)||u.race!==`covenant`||this.data.defs[d.def].bio)&&(f=`move`),f===`repair`&&d.kind===`building`&&!d.done){d.owner===e&&this.give(t,this.ord(`construct`,{id:a}),c);return}let y=0,b=0;if(p>1&&(f===`move`||f===`amove`||f===`patrol`||f===`unload`&&!a)){if(v){let e=g>_?Math.floor(_*100/g):100;y=Math.trunc((t.x-m)*e/100),b=Math.trunc((t.y-h)*e/100)}else{let e=l(p),t=Math.floor(o/(e+1));y=(o%(e+1)*2-e)*380,b=(t*2-e)*380}}let x=this.ord(f,{x:r,y:i,id:a,ref:s,sx:y,sy:b});f===`patrol`&&(x.ref=`${t.x},${t.y}`),this.give(t,x,c)})}give(e,t,n){n&&e.orders.length?e.orders.length<16&&e.orders.push(t):(this.release(e),e.orders=[t],e.target=0,e.wt=0,e.stuck=0,e.bestD=0)}next_(e){e.orders.shift(),e.wt=0,e.stuck=0,e.bestD=0}castSelf(e,t){let n=this.data.ab[t];if(!(e.modeT>0)){if(t===`siege`)e.modeT=n.duration,e.modeTo=this.data.defs[e.def].id===`bulwark`?`bulwark_siege`:`bulwark`,e.orders=[];else if(t===`burrow`){if(this.data.defs[e.def].fly)return;this.release(e),e.modeT=n.duration,e.modeTo=`burrow`,e.orders=[]}else t===`cloak`?e.cloak?e.cloak=!1:e.energy>=n.energy?(e.energy-=n.energy,e.cloak=!0):this.say(e.owner,`Not enough energy`):t===`stim`&&e.hp>1e3&&e.stim<=this.tick&&(e.hp-=1e3,e.stim=this.tick+n.duration);this.events.push({k:`cast`,ref:t,x:e.x,y:e.y,id:e.id})}}castAt(e,t){let n=this.data.ab[t.ref],r=this.get(t.id),i=this.team(e.owner);if(e.energy<n.energy)return;let a=t.x,s=t.y;if(n.target===`unit`){if(!r||r.stasis>this.tick)return;if(a=r.x,s=r.y,t.ref===`devour`){if(r.owner!==e.owner||r.kind!==`unit`||r.id===e.id)return;this.kill(r,0),e.energy=Math.min(this.D(e).energy,e.energy+n.power*100)}else{if(!this.enemies(e.owner,r.owner)||!this.visibleTo(i,r)||t.ref===`snipe`&&(r.kind!==`unit`||!this.data.defs[r.def].bio))return;this.hurt(r,n.power*100,e.id,e.owner)}}else{let r=e=>{for(let t of this.near(a,s,n.radius+o))t.kind===`unit`&&u(t.x-a,t.y-s)<=n.radius&&e(t)};t.ref===`nullpulse`?r(e=>{e.shield=Math.max(0,e.shield-n.power*100),e.energy=0}):t.ref===`ensnare`?r(t=>{this.enemies(e.owner,t.owner)&&(t.slow=this.tick+n.duration,t.slowPct=n.power,t.reveal=this.tick+n.duration)}):t.ref===`stasis`?r(t=>{t.id!==e.id&&(t.stasis=this.tick+n.duration)}):this.zones.push({k:t.ref,x:a,y:s,r:n.radius,until:this.tick+n.duration,power:n.power,owner:e.owner})}e.energy-=n.energy,e.abCd=this.tick+n.cooldown,e.cloak=!1,this.events.push({k:`cast`,ref:t.ref,x:a,y:s,id:e.id})}step(e){if(this.events=[],this.over)return;this.tick++,this.hashUnits();for(let t of e)this.apply(t);for(let e of this.ais)if(!this.players[e.p].out)for(let t of e.think())this.apply(t);this.recount(),this.tick%20==0&&this.spreadBlight();let t=this.ents.length;for(let e=0;e<t;e++){let t=this.ents[e];t.dead||(t.moving=!1,t.kind===`unit`?this.unit(t):t.kind===`building`&&this.building(t))}if(this.transfer(),this.separate(),this.projectiles(),this.zoneTick(),this.tick%10==0&&this.upkeep(),this.ents.some(e=>e.dead)&&(this.ents=this.ents.filter(e=>(e.dead&&this.byId.delete(e.id),!e.dead))),this.tick%5==0&&this.look(),this.tick%200==0)for(let e of this.players)e.graph.push([e.gathered,e.used>>1,e.killed]);this.tick%10==0&&this.checkEnd()}recount(){for(let e of this.players){e.used=0,e.cap=0,e.count.length=0,e.making.length=0;for(let t=0;t<this.data.defs.length;t++)e.count.push(0),e.making.push(0)}for(let e of this.ents){if(e.dead||e.owner<0)continue;let t=this.players[e.owner],n=this.data.defs[e.def];e.done?(t.count[e.def]++,t.cap+=n.provides):t.making[e.def]++,e.kind===`unit`&&(t.used+=n.supply);for(let n of e.riders)t.count[n.def]++,t.used+=this.data.defs[n.def].supply;for(let n of e.prod){let e=this.data.defs[n.def];t.making[n.def]+=e.count,n.t>0&&(t.used+=e.supply*e.count)}e.morph>=0&&t.making[e.morph]++}for(let e of this.players)e.cap=Math.min(e.cap,this.data.r.maxSupply)}hashUnits(){this.next.length<this.ents.length&&(this.next=new Int32Array(this.ents.length*2+64),this.px=new Int32Array(this.next.length),this.py=new Int32Array(this.next.length)),this.head.fill(-1);for(let e=this.ents.length-1;e>=0;e--){let t=this.ents[e];if(t.dead||t.kind===`shards`||t.kind===`ichor`){this.next[e]=-1;continue}let n=Math.floor(t.y/(2*o))*this.hx+Math.floor(t.x/(2*o));this.next[e]=this.head[n],this.head[n]=e}}near(e,t,n){let r=[],i=Math.max(0,Math.floor((e-n)/(2*o))),a=Math.min(this.hx-1,Math.floor((e+n)/(2*o))),s=Math.max(0,Math.floor((t-n)/(2*o))),c=Math.min(this.hy-1,Math.floor((t+n)/(2*o)));for(let e=s;e<=c;e++)for(let t=i;t<=a;t++)for(let n=this.head[e*this.hx+t];n>=0;n=this.next[n]){let e=this.ents[n];e&&!e.dead&&r.push(e)}return r}stow(e,t){this.release(e),e.orders=[],e.target=0,e.moving=!1,e.wt=0,t.riders.push(e),this.byId.delete(e.id),this.ents=this.ents.filter(t=>t!==e)}transfer(){for(let[e,t]of this.boarding)this.byId.get(e.id)===e&&this.canRide(e,t)&&(this.events.push({k:`board`,id:e.id,x:e.x,y:e.y}),this.stow(e,t));if(this.boarding.length=0,this.landing.length){for(let[e,t,n,r]of this.landing){let i=t.riders.indexOf(e);t.dead||i<0||(t.riders.splice(i,1),e.x=n,e.y=r,e.fx=t.fx,e.fy=t.fy,e.cd=e.cd.map(e=>Math.max(e,10)),this.add(e),this.events.push({k:`land`,id:e.id,x:n,y:r}))}this.landing.length=0,this.ents.sort((e,t)=>e.id-t.id)}for(let e of this.ents)for(let t of e.riders)t.x=e.x,t.y=e.y}ground(e){let t=Math.floor(e.x/o),n=Math.floor(e.y/o),r=null,i=1/0;for(let a=n-2;a<=n+2;a++)for(let n=t-2;n<=t+2;n++){if(!this.nav.open(n,a))continue;let t=n*o+o/2,s=a*o+o/2,c=u(t-e.x,s-e.y);for(let e of this.near(t,s,o))e.kind===`unit`&&!this.flying(e)&&u(e.x-t,e.y-s)<512&&(c+=3*o);c<i&&(i=c,r={x:t,y:s})}return r}unload(e,t){if(!e.riders.length)return this.next_(e);if(!t.id&&t.ref!==`here`){if(!this.go(e,t.x,t.y,t))return;t.ref=`here`}if(e.abCd>this.tick)return;let n=t.id?e.riders.find(e=>e.id===t.id):e.riders[0];if(!n)return this.next_(e);let r=this.ground(e);if(!r)return this.say(e.owner,`No ground to land on`),this.next_(e);this.landing.push([n,e,r.x,r.y]),e.abCd=this.tick+10,t.id&&this.next_(e)}speed(e){let t=this.D(e),n=t.speed;return t.race===`skarn`&&!t.fly&&this.blight[this.cell(e)]&&(n+=Math.floor(n*this.data.r.blightSpeed/100)),e.stim>this.tick&&(n+=Math.floor(n*this.data.ab.stim.power/100)),e.slow>this.tick&&(n-=Math.floor(n*e.slowPct/100)),n}unit(e){if(e.stasis>this.tick||e.summon>this.tick)return;let t=this.D(e);for(let n=0;n<t.weapons.length;n++)e.cd[n]>0&&e.cd[n]--;if(e.modeT>0){--e.modeT===0&&(e.modeTo===`burrow`?e.burrowed=!e.burrowed:(e.def=this.data.byId[e.modeTo].idx,e.cd=[10,10]));return}let n=e.orders[0];if(e.burrowed){if(n){(this.data.defs[e.def].id!==`lurkfang`||n.k!==`attack`&&n.k!==`hold`)&&this.castSelf(e,`burrow`);return}this.guard(e,t,!1)}else if(!n)t.worker&&e.cargo&&e.target,t.abilities.includes(`heal`)?this.heal(e):this.guard(e,t,!0);else switch(n.k){case`move`:this.go(e,n.x,n.y,n)&&this.next_(e);break;case`follow`:{let t=this.get(n.id);if(!t){this.next_(e);break}this.gap(e,t)>1024&&this.go(e,t.x,t.y,null);break}case`board`:{let t=this.get(n.id);if(!t||!this.canRide(e,t)){this.next_(e);break}this.gap(e,t)<=512?this.boarding.push([e,t]):this.go(e,t.x,t.y,null);break}case`fetch`:{let t=this.get(n.id);if(!t||!this.canRide(t,e)){this.next_(e);break}this.gap(e,t)<=512?this.boarding.push([t,e]):this.go(e,t.x,t.y,null);break}case`unload`:this.unload(e,n);break;case`amove`:if(t.abilities.includes(`heal`)&&this.heal(e))break;!this.fight(e,t)&&this.go(e,n.x,n.y,n)&&this.next_(e);break;case`patrol`:if(!this.fight(e,t)&&this.go(e,n.x,n.y,n)){let t=n.ref.split(`,`);n.ref=`${n.x},${n.y}`,n.x=Number(t[0]),n.y=Number(t[1]),n.sx=n.sy=0,e.wt=0,e.bestD=0}break;case`hold`:this.guard(e,t,!1);break;case`attack`:{let r=this.get(n.id);if(!this.targetable(this.team(e.owner),r)||this.pickWeapon(t,r)<0){this.next_(e);break}this.engage(e,t,r,!0);break}case`cast`:{let r=this.data.ab[n.ref],i=n.id?this.get(n.id):void 0;if(r.target===`unit`&&!i){this.next_(e);break}let a=i&&r.target===`unit`?i.x:n.x,o=i&&r.target===`unit`?i.y:n.y;u(e.x-a,e.y-o)<=r.range+t.radius?(this.face(e,a-e.x,o-e.y),this.castAt(e,n),this.next_(e)):this.go(e,a,o,null)&&this.next_(e);break}case`gather`:this.gather(e,n);break;case`return`:this.deliver(e)&&this.next_(e);break;case`build`:this.startBuild(e,n);break;case`construct`:{let t=this.get(n.id);if(!t||t.done){this.next_(e),e.orders.length||this.autoGather(e);break}if(t.builder!==e.id){let n=this.get(t.builder);if(n&&n.orders[0]?.k===`construct`&&n.orders[0].id===t.id){this.next_(e);break}}this.reach(e,t)&&(t.builder=e.id,this.face(e,t.x-e.x,t.y-e.y),this.construct(t));break}case`repair`:this.repair(e,n)}}face(e,t,n){(t||n)&&(e.fx=t,e.fy=n)}pickWeapon(e,t){let n=this.flying(t);for(let t=0;t<e.weapons.length;t++){let r=e.weapons[t].targets;if(r===`both`||r===`air`===n)return t}return-1}go(e,t,n,r){let i=this.data.defs[e.def],a=this.speed(e);if(a<=0)return!0;let s=t+(r?.sx??0),c=n+(r?.sy??0);if(s=d(s,o,this.map.w*o-o-1),c=d(c,o,this.map.h*o-o-1),!i.fly){let i=this.cell({x:s,y:c}),l=this.cell(e),f=this.nav.components();if(!r||!r.sx&&!r.sy||this.nav.open(i%this.map.w,Math.floor(i/this.map.w))&&this.nav.clear(s,c,d(t,0,this.map.w*1024-1),d(n,0,this.map.h*1024-1))||(r.sx=r.sy=0,s=t,c=n,i=this.cell({x:t,y:n})),f[l]===0)return this.eject(e),!1;if(f[i]!==f[l]){if((i=this.nav.nearest(i%this.map.w,Math.floor(i/this.map.w),l))<0)return!0;s=i%this.map.w*o+o/2,c=Math.floor(i/this.map.w)*o+o/2,r&&(r.x=s,r.y=c,r.sx=r.sy=0)}let p=u(s-e.x,c-e.y);if(p<=a)return this.stepTo(e,s,c,a),!0;if(r){if(!e.bestD||p<e.bestD-256)e.bestD=p,e.stuck=0;else if(++e.stuck>(p<5120?14:200)){if(e.stuck=0,p<5120)return!0;e.bestD=0}}return this.steer(e,s,c,a,()=>{let e=this.cell({x:d(t,0,this.map.w*o-1),y:d(n,0,this.map.h*o-1)});return this.nav.field(f[e]===f[l]?e:i)}),!1}let l=u(s-e.x,c-e.y);if(r){if(!e.bestD||l<e.bestD-256)e.bestD=l,e.stuck=0;else if(++e.stuck>20&&l<5120)return!0}return this.stepTo(e,s,c,a),l<=a}steer(e,t,n,r,i,a){if(e.wt<=this.tick||u(e.wx-e.x,e.wy-e.y)<=r){if(u(t-e.x,n-e.y)<14336&&this.nav.clear(e.x,e.y,t,n,a))e.wx=t,e.wy=n,e.wt=this.tick+6;else{let r=this.nav.waypoint(e.x,e.y,i(),e.stuck>30?1:12);r>=0?(e.wx=r%this.map.w*o+o/2,e.wy=Math.floor(r/this.map.w)*o+o/2):(e.wx=t,e.wy=n),e.wt=this.tick+6+(e.id&3)}}this.stepTo(e,e.wx,e.wy,r)}stepTo(e,t,n,r){let i=t-e.x,a=n-e.y,o=u(i,a);if(o===0)return;let s=i,c=a;o>r&&(s=Math.trunc(i*r/o),c=Math.trunc(a*r/o)),this.face(e,i,a),e.moving=!0,this.shift(e,s,c)}shift(e,t,n){if(this.data.defs[e.def].fly)return e.x=d(e.x+t,o/2,this.map.w*o-o/2),e.y=d(e.y+n,o/2,this.map.h*o-o/2),!0;let r=(e,t)=>this.nav.open(Math.floor(e/o),Math.floor(t/o));return r(e.x+t,e.y+n)?(e.x+=t,e.y+=n,!0):t&&r(e.x+t,e.y)?(e.x+=t,!0):n&&r(e.x,e.y+n)?(e.y+=n,!0):(e.wt=0,!1)}reach(e,t,n=340){if(this.gap(e,t)<=n)return!0;if(t.kind===`unit`)return this.go(e,t.x,t.y,null),!1;let r=this.rect(t),i=this.speed(e);if(this.flying(e))return this.stepTo(e,t.x,t.y,i),!1;let a=d(e.x,r.x*o+100,(r.x+r.w)*o-100),s=d(e.y,r.y*o+100,(r.y+r.h)*o-100);return this.steer(e,a,s,i,()=>this.nav.field(-1,r),r),!1}acquire(e,t,n){let r=this.team(e.owner),i=null,a=1/0;for(let s of this.near(e.x,e.y,n+2*o)){if(!this.enemies(e.owner,s.owner))continue;let c=this.pickWeapon(t,s);if(c<0)continue;let l=this.gap(e,s);if(l>n||l<t.weapons[c].minRange||!this.targetable(r,s))continue;let u=this.data.defs[s.def],d=l;s.kind===`building`&&!u.weapons.length?d+=40*o:!u.weapons.length&&!u.abilities.length&&!u.bay?d+=12*o:u.worker&&(d+=3*o),e.target===s.id&&(d-=o),l<=t.weapons[c].range&&(d-=2*o),(d<a||d===a&&s.id<i.id)&&(a=d,i=s)}return i}current(e,t,n){let r=this.get(e.target);if(r&&(!this.targetable(this.team(e.owner),r)||!this.enemies(e.owner,r.owner)||this.gap(e,r)>n+2048)&&(r=void 0),!r||(this.tick+e.id)%10==0){if(!r&&(this.tick+e.id)%4!=0)return e.target=0,null;r=this.acquire(e,t,n)??void 0}return e.target=r?r.id:0,r??null}fight(e,t){if(!t.weapons.length||t.weapons[0].burrowedOnly)return!1;let n=this.current(e,t,t.sight*o);return n?(this.engage(e,t,n,!0),!0):!1}guard(e,t,n){if(!t.weapons.length||t.weapons[0].burrowedOnly&&!e.burrowed||e.burrowed&&!t.weapons[0].burrowedOnly)return;let r=0;for(let e of t.weapons)r=Math.max(r,e.range);if(t.worker){if(e.target&&this.get(e.target)){let n=this.get(e.target);this.targetable(this.team(e.owner),n)&&this.pickWeapon(t,n)>=0&&this.gap(e,n)<10240?this.engage(e,t,n,!0):e.target=0}else e.target=0;return}let i=this.current(e,t,n&&t.speed>0?Math.max(r,7*o):r);i&&this.engage(e,t,i,n&&t.speed>0)}engage(e,t,n,r){let i=this.pickWeapon(t,n);if(i<0)return;let a=t.weapons[i],o=this.gap(e,n);e.target=n.id,a.burrowedOnly&&!e.burrowed?o>a.range-1024?r&&this.go(e,n.x,n.y,null):e.modeT===0&&(e.modeT=this.data.ab.burrow.duration,e.modeTo=`burrow`):o<=a.range&&o>=a.minRange?(this.face(e,n.x-e.x,n.y-e.y),e.cd[i]<=0&&this.fire(e,t,a,i,n)):!r||o<a.minRange||e.burrowed||(n.kind===`unit`?this.chase(e,n):this.reach(e,n,Math.max(200,a.range-100)))}chase(e,t){let n=this.data.defs[e.def],r=this.speed(e);if(!(r<=0)){if(n.fly||this.nav.clear(e.x,e.y,t.x,t.y))return this.stepTo(e,t.x,t.y,r);this.steer(e,t.x,t.y,r,()=>{let n=(Math.floor(t.x/o)>>2)*4+2,r=(Math.floor(t.y/o)>>2)*4+2;return this.nav.field(this.nav.nearest(n,r,this.cell(e)))})}}uphill(e,t,n){return!this.flying(e)&&!this.flying(t)&&n.range>1024&&e.kind===`unit`&&this.ter.height[this.cell(e)]<this.ter.height[this.cell(t)]}fire(e,t,n,r,i){let a=n.cooldown;e.stim>this.tick&&(a=Math.floor(a*100/(100+this.data.ab.stim.power))),e.cd[r]=Math.max(1,a),e.cloak===!1&&t.cloaked,this.events.push({k:`fire`,id:e.id,target:i.id,wi:r,x:i.x,y:i.y});let s=this.uphill(e,i,n);switch(n.delivery){case`projectile`:for(let t=0;t<n.hits;t++)this.projs.push({id:this.nextId++,x:e.x,y:e.y,from:e.id,owner:e.owner,target:i.id,tx:i.x,ty:i.y,def:e.def,wi:r,dmg:n.damage,speed:n.projSpeed-t*90,uphill:s});break;case`line`:{let r=i.x-e.x,a=i.y-e.y,c=Math.max(1,u(r,a)),l=n.range+t.radius+o/2;for(let t of this.near(e.x,e.y,l+2*o)){if(!this.enemies(e.owner,t.owner)||this.flying(t)||this.hidden(t)&&t.burrowed)continue;let u=t.x-e.x,d=t.y-e.y,f=Math.trunc((u*r+d*a)/c),p=Math.abs(Math.trunc((u*a-d*r)/c)),m=t.kind===`unit`?this.data.defs[t.def].radius:this.data.defs[t.def].radius+o/2;(t.id===i.id||f>0&&f<l+m&&p<n.splash+m)&&this.strike(t,n,n.damage*n.hits,e.id,e.owner,s)}break}case`chain`:{let t=[i.id],r=[e.x,e.y,i.x,i.y],a=n.damage*n.hits,c=i;this.strike(i,n,a,e.id,e.owner,s);for(let i=0;i<n.bounces;i++){a=Math.floor(a*2/3);let i=null,l=3*o;for(let r of this.near(c.x,c.y,4*o)){if(t.includes(r.id)||!this.enemies(e.owner,r.owner)||!this.targetable(this.team(e.owner),r)||n.targets!==`both`&&n.targets===`air`!==this.flying(r))continue;let a=this.gap(c,r);(a<l||a===l&&i&&r.id<i.id)&&(l=a,i=r)}if(!i)break;t.push(i.id),r.push(i.x,i.y),this.strike(i,n,a,e.id,e.owner,s),c=i}this.events.push({k:`chain`,pts:r});break}case`suicide`:this.splash(i.x,i.y,n,n.damage,e.id,e.owner,0,s,!1),this.kill(e,0);break;default:if(n.splash)this.splash(i.x,i.y,n,n.damage*n.hits,e.id,e.owner,i.id,s,this.flying(i));else for(let t=0;t<n.hits;t++)this.strike(i,n,n.damage,e.id,e.owner,s)}}splash(e,t,n,r,i,a,s,c,l){this.events.push({k:`boom`,x:e,y:t,r:n.splash,type:n.type});for(let d of this.near(e,t,n.splash+3*o)){if(!this.enemies(a,d.owner)||this.flying(d)!==l&&n.targets!==`both`)continue;let o=d.kind===`unit`?Math.max(0,u(d.x-e,d.y-t)-this.data.defs[d.def].radius):this.gapRect(e,t,this.rect(d),0);d.id===s?this.strike(d,n,r,i,a,c):o<=n.splash&&this.strike(d,n,o*2<=n.splash?r:Math.floor(r/2),i,a,c)}}strike(e,t,n,r,i,a){if(e.dead||e.stasis>this.tick)return;if(e.kind===`unit`&&!this.flying(e)&&t.range>1024&&!t.splash){for(let t of this.zones)if(t.k===`shroud`&&u(t.x-e.x,t.y-e.y)<=t.r)return}a&&(n=Math.floor(n*(100-this.data.r.uphillPenalty)/100));let o=this.D(e);if(this.wake(e,r,i),e.shield>0){if(e.shield>=n){e.shield-=n,this.events.push({k:`hit`,id:e.id,by:r});return}n-=e.shield,e.shield=0}let s=t.type===`arcane`?0:o.armor;n=Math.max(50,Math.floor((n-s)*this.data.matrix[de.indexOf(t.type)][o.clsI]/100)),t.poison&&e.kind===`unit`&&e.shield<=0&&((e.psnT<=this.tick||t.poison>=e.psn)&&(e.psn=t.poison,e.psnBy=i),e.psnT=Math.max(e.psnT,this.tick+t.poisonTime)),this.lose(e,n,r,i)}wake(e,t,n){let r=this.get(t);if(e.lastHit=this.tick,e.lastHitBy=n,e.kind!==`unit`||!r||e.burrowed)return;let i=this.data.defs[e.def];!e.orders.length&&!e.target&&i.weapons.length&&!i.worker&&this.pickWeapon(i,r)>=0&&this.targetable(this.team(e.owner),r)&&(e.target=r.id);for(let t of this.near(e.x,e.y,4*o))if(t.kind===`unit`&&t.owner===e.owner&&!t.orders.length&&!t.target&&!t.burrowed){let n=this.data.defs[t.def];!n.worker&&n.weapons.length&&this.pickWeapon(n,r)>=0&&this.targetable(this.team(e.owner),r)&&(t.orders=[this.ord(`amove`,{x:r.x,y:r.y})])}}hurt(e,t,n,r){if(!(e.dead||e.stasis>this.tick)){if(e.lastHit=this.tick,e.lastHitBy=r,e.shield>0){let n=Math.min(e.shield,t);e.shield-=n,t-=n}t>0&&this.lose(e,t,n,r)}}lose(e,t,n,r){if(e.hp-=t,this.events.push({k:`hit`,id:e.id,by:n}),e.hp>0)return;let i=this.byId.get(n);if(i&&i.kills++,r>=0){let t=this.data.defs[e.def];this.players[r].killed+=t.shards+t.ichor;for(let t of e.riders){let e=this.data.defs[t.def];this.players[r].killed+=e.shards+e.ichor}}this.players[e.owner].lost+=1+e.riders.length,this.kill(e,n)}kill(e,t){if(!e.dead){e.dead=!0,this.release(e),this.events.push({k:`die`,id:e.id,def:e.def,owner:e.owner,x:e.x,y:e.y,by:t});for(let n of e.riders)n.dead=!0,this.events.push({k:`die`,id:n.id,def:n.def,owner:n.owner,x:e.x,y:e.y,by:t});e.riders=[],e.kind===`building`&&(this.nav.setBlock(this.rect(e),!1),e.well&&this.nav.setBlock(this.rect(e),!0),this.data.defs[e.def].power&&this.updatePower())}}heal(e){let t=this.data.ab.heal,n=this.get(e.target),r=t=>!t||t.kind!==`unit`||t.owner<0||this.enemies(e.owner,t.owner)||t.id===e.id||!this.data.defs[t.def].bio||t.hp>=this.D(t).hp;if(r(n)&&(n=void 0,e.target=0,e.energy>=100&&(this.tick+e.id)%5==0)){let t=7*o;for(let i of this.near(e.x,e.y,7*o))if(!r(i)){let r=this.gap(e,i);r<t&&(t=r,n=i)}}if(!n||e.energy<25)return!1;if(e.target=n.id,this.gap(e,n)>t.range)return this.go(e,n.x,n.y,null),!0;this.face(e,n.x-e.x,n.y-e.y);let i=Math.min(Math.floor(t.power*100/20),this.D(n).hp-n.hp);return n.hp+=i,e.energy=Math.max(0,e.energy-Math.ceil(i/2)),this.tick%10==0&&this.events.push({k:`cast`,ref:`heal`,x:n.x,y:n.y,id:e.id}),!0}autoGather(e){let t=this.freeNode(e,e.x,e.y,14*o);t&&(e.orders=[this.ord(`gather`,{id:t.id})])}loads(e){let t=new Map;for(let n of this.ents)!n.dead&&n.kind===`unit`&&n.id!==e.id&&n.owner===e.owner&&n.orders[0]?.k===`gather`&&t.set(n.orders[0].id,(t.get(n.orders[0].id)??0)+1);return t}roomier(e,t){let n=this.loads(e),r=n.get(t.id)??0;if(r<2)return null;let i=null,a=1/0;for(let s of this.nodeEnts){let c=n.get(s.id)??0;if(s.dead||s.id===t.id||c>=r||u(s.x-t.x,s.y-t.y)>=12288)continue;let l=u(s.x-e.x,s.y-e.y)+c*12*o;l<a&&(a=l,i=s)}return i}freeNode(e,t,n,r){let i=this.loads(e),a=null,s=r;for(let r of this.nodeEnts){if(r.dead||!this.seen[this.team(e.owner)][r.ty*this.map.w+r.tx])continue;let c=u(r.x-t,r.y-n)+(i.get(r.id)??0)*3*o;c<s&&(s=c,a=r)}return a}gather(e,t){let n=this.data.r;if(e.cargo&&!e.mineT){if(e.orders.length>1){this.deliver(e)&&this.next_(e);return}if(!this.deliver(e))return}let r=this.get(t.id);if(!r||r.kind===`shards`&&r.amount<=0){this.release(e);let n=this.freeNode(e,e.x,e.y,12*o);n?t.id=n.id:this.next_(e);return}let i=r,a=!1;if(r.kind===`ichor`||r.kind===`building`){if(a=!0,r.kind===`ichor`){let n=this.ents.find(t=>!t.dead&&t.kind===`building`&&t.well===r.id&&t.owner===e.owner);if(!n){this.next_(e);return}t.id=n.id;return}if(!r.done){this.reach(e,r,1024);return}i=r}if(this.reach(e,i)){if(i.busy&&i.busy!==e.id){let n=this.get(i.busy);if(!n||n.node!==i.id)i.busy=0;else{if(!a&&(this.tick+e.id)%8==0){let n=this.roomier(e,i);n&&(t.id=n.id,e.wt=0)}return}}if(i.busy=e.id,e.node=i.id,this.face(e,i.x-e.x,i.y-e.y),!(++e.mineT<(a?n.ichorTime:n.shardTime))){if(a){let t=this.byId.get(i.well),r=Math.min(n.ichorTrip,Math.max(1,t.amount));t.amount=Math.max(0,t.amount-r),e.cargo=r,e.cargoK=2}else{let t=Math.min(n.shardTrip,i.amount);i.amount-=t,e.cargo=t,e.cargoK=1,i.amount<=0&&(i.dead=!0,this.nav.setBlock(this.rect(i),!1))}this.release(e),e.wt=0}}}deliver(e){let t=null,n=1/0;for(let r of this.ents)if(!r.dead&&r.kind===`building`&&r.owner===e.owner&&r.done&&this.data.defs[r.def].main){let i=this.gap(e,r);i<n&&(n=i,t=r)}if(!t||!this.reach(e,t))return!1;let r=this.players[e.owner],i=e.cargo;if(r.ai===`nightmare`){let e=i*this.data.r.nightmareBonus;i+=Math.floor(e/100)+ +(this.rng.int(100)<e%100)}return e.cargoK===1?r.shards+=i:r.ichor+=i,r.gathered+=i,e.cargo=0,e.cargoK=0,e.wt=0,this.events.push({k:`deposit`,id:e.id}),!0}startBuild(e,t){let n=this.data.byId[t.ref],r={x:t.x,y:t.y,w:n.w,h:n.h},i=e.owner,a=t.x*o+n.w*o/2,s=t.y*o+n.h*o/2;if(this.gapRect(e.x,e.y,r,this.data.defs[e.def].radius)>(n.extractor?400:200)){if(n.extractor){let t=this.speed(e);this.steer(e,d(e.x,r.x*o+100,(r.x+r.w)*o-100),d(e.y,r.y*o+100,(r.y+r.h)*o-100),t,()=>this.nav.field(-1,r),r),++e.stuck>1200&&this.next_(e)}else(this.go(e,a,s,null)||++e.stuck>1200)&&this.next_(e);return}let c=this.canPlace(i,n,t.x,t.y,e.id);if(c){this.say(i,c),this.next_(e),this.autoGather(e);return}if(!this.techOk(i,n)||!this.pay(i,n.shards,n.ichor)){this.next_(e),this.autoGather(e);return}this.players[i].built[n.id]=(this.players[i].built[n.id]??0)+1,this.next_(e);let l=this.addBuilding(n,i,t.x,t.y,!1);n.race===`skarn`?(this.release(e),e.dead=!0,this.events.push({k:`cast`,ref:`mutate`,x:l.x,y:l.y,id:l.id})):n.race===`covenant`?(l.builder=e.id,e.orders.unshift(this.ord(`construct`,{id:l.id}))):e.orders.length||(n.extractor?e.orders=[this.ord(`gather`,{id:l.id})]:this.autoGather(e))}construct(e){let t=this.D(e);e.prog++;let n=n=>Math.floor(n*9*e.prog/(10*t.time))-Math.floor(n*9*(e.prog-1)/(10*t.time));if(e.hp=Math.min(t.hp,e.hp+n(t.hp)),e.shield=Math.min(t.shield,e.shield+n(t.shield)),e.prog>=t.time){e.done=!0,this.events.push({k:`built`,id:e.id}),t.power&&this.updatePower(),t.main&&t.race===`skarn`&&(e.larvae=1);let n=this.get(e.builder);n&&t.extractor&&(n.orders=[this.ord(`gather`,{id:e.id})])}}repair(e,t){let n=this.get(t.id);if(!n||n.hp>=this.D(n).hp){this.next_(e);return}if(!this.reach(e,n))return;let r=this.players[e.owner],i=this.D(n);if(this.face(e,n.x-e.x,n.y-e.y),this.tick%20==0){let t=Math.max(1,Math.floor(i.shards*this.data.r.repairRate*20/(i.hp*4)));if(r.shards<t){this.next_(e);return}r.shards-=t}n.hp=Math.min(i.hp,n.hp+this.data.r.repairRate),this.tick%10==0&&this.events.push({k:`cast`,ref:`repair`,x:n.x,y:n.y,id:e.id})}updatePower(){for(let e of this.ents)if(!e.dead&&e.kind===`building`){let t=this.data.defs[e.def];t.race!==`aelyth`||t.main||t.power||t.extractor||(e.powered=this.powered(e.owner,e.x,e.y))}}building(e){let t=this.D(e),n=this.players[e.owner],r=this.data.r;if(!e.done){t.race!==`covenant`&&this.construct(e);return}if(!e.powered)return;for(let n=0;n<t.weapons.length;n++)e.cd[n]>0&&e.cd[n]--;if(t.weapons.length&&this.guard(e,t,!1),t.race===`skarn`&&t.main&&(e.larvae<r.larvaMax?++e.larvaT>=r.larvaTime&&(e.larvaT=0,e.larvae++):e.larvaT=0),e.addonNext&&--e.addonT<=0&&(e.addon=e.addonNext,e.addonNext=``,this.events.push({k:`built`,id:e.id})),e.morph>=0&&--e.morphT<=0){let r=n.stats[e.morph];e.hp+=r.hp-t.hp,e.def=e.morph,e.morph=-1,this.events.push({k:`built`,id:e.id})}if(e.research&&--e.researchT<=0){let t=this.data.upById[e.research];n.ups[t.id]=(n.ups[t.id]??0)+1,n.stats=n.stats.map((e,n)=>function(e,t,n){if(!(e.race===n.race&&(n.who.includes(`all`)||n.who.includes(e.id)||e.modeOf!==void 0&&n.who.includes(e.modeOf)||e.kind===`unit`&&!e.worker&&(n.who.includes(`ground`)&&!e.fly||n.who.includes(`air`)&&e.fly)))||n.stat===`unlock`)return e;let r={...e,weapons:e.weapons.map(e=>({...e}))},i=e=>U(e*n.amount/100);switch(n.stat){case`damage`:r.weapons.forEach((e,n)=>{e.damage+=Math.max(50,i(t.weapons[n].damage))});break;case`armor`:r.armor+=U(n.amount*100);break;case`speed`:r.speed+=i(t.speed);break;case`range`:for(let e of r.weapons)e.range+=U(n.amount*o);break;case`cooldown`:r.weapons.forEach((e,n)=>{e.cooldown=Math.max(1,e.cooldown+i(t.weapons[n].cooldown))});break;case`sight`:r.sight+=U(n.amount);break;case`energy`:r.energy+=i(t.energy);break;case`shield`:r.shield+=i(t.shield);break;case`hp`:r.hp+=i(t.hp)}return r}(e,this.data.defs[n],t)),this.events.push({k:`research`,p:e.owner,ref:t.id}),e.research=``}let i=t.race===`skarn`?e.prod.length:e.addon===`twin`?2:1;for(let t=0;t<Math.min(i,e.prod.length);t++){let r=e.prod[t],i=this.data.defs[r.def];if(r.t===0){if(i.supply&&n.used+i.supply*i.count>n.cap)continue;n.used+=i.supply*i.count}if(!(++r.t<r.total)){e.prod.splice(t,1),t--;for(let t=0;t<i.count;t++){let t=this.spawnNear(i,e.owner,e,e.hasRally?e.rx:e.x,e.hasRally?e.ry:e.y+3*o);if(!t)continue;n.made++,n.built[i.id]=(n.built[i.id]??0)+1;let r=e.rid?this.get(e.rid):void 0;e.hasRally?t.orders=[i.worker&&r&&r.kind!==`unit`&&(r.owner<0||this.data.defs[r.def].extractor)?this.ord(`gather`,{id:r.id}):this.ord(`move`,{x:e.rx,y:e.ry})]:i.worker&&this.autoGather(t)}}}}spreadBlight(){let e=this.blight,t=this.map.w;e.fill(0);for(let n of this.ents){if(n.dead||n.kind!==`building`||!n.done)continue;let r=this.data.defs[n.def];if(!r.blight)continue;let i=Math.floor((this.tick-n.born)/40),a=Math.min(r.blight,(n.born===0?r.blight:3)+i,20),s=this.circles[a],c=Math.floor(n.x/o),l=Math.floor(n.y/o);for(let n=0;n<s.length;n+=2){let r=l+s[n];if(!(r<0||r>=this.map.h))for(let i=Math.max(0,c-s[n+1]);i<=Math.min(t-1,c+s[n+1]);i++)this.ter.build[r*t+i]&&(e[r*t+i]=1)}}}separate(){this.hashUnits();let e=this.ents,t=e.length,n=this.px,r=this.py;for(let i=0;i<t;i++){n[i]=0,r[i]=0;let t=e[i];if(t.dead||t.kind!==`unit`||t.stasis>this.tick)continue;let a=this.data.defs[t.def],s=t.orders[0]?.k;if(a.speed===0||t.burrowed||a.worker&&(s===`gather`||s===`return`||s===`construct`||s===`build`))continue;let c=Math.floor(t.x/(2*o)),l=Math.floor(t.y/(2*o)),f=0,p=0;for(let n=Math.max(0,l-1);n<=Math.min(this.hy-1,l+1);n++)for(let r=Math.max(0,c-1);r<=Math.min(this.hx-1,c+1);r++)for(let o=this.head[n*this.hx+r];o>=0;o=this.next[o]){if(o===i)continue;let n=e[o];if(n.dead||n.kind!==`unit`||n.burrowed)continue;let r=this.data.defs[n.def];if(r.fly!==a.fly||r.worker&&n.orders[0]?.k===`gather`)continue;let s=a.radius+r.radius,c=t.x-n.x,l=t.y-n.y;if(c>=s||c<=-s||l>=s||l<=-s)continue;let d=u(c,l);if(d>=s)continue;let m=!t.moving&&t.target!==0?6:r.speed===0||!n.moving&&n.target!==0?2:3;d===0?(f+=(t.id&1?1:-1)*40,p+=(t.id&2?1:-1)*40):(f+=Math.trunc(c*(s-d)/(d*m)),p+=Math.trunc(l*(s-d)/(d*m)))}n[i]=d(f,-gn,gn),r[i]=d(p,-gn,gn)}for(let i=0;i<t;i++)(n[i]||r[i])&&this.shift(e[i],n[i],r[i])}projectiles(){if(!this.projs.length)return;let e=[];for(let t of this.projs){let n=this.get(t.target);n&&(t.tx=n.x,t.ty=n.y);let r=t.tx-t.x,i=t.ty-t.y,a=u(r,i);if(a>t.speed){t.x+=Math.trunc(r*t.speed/a),t.y+=Math.trunc(i*t.speed/a),e.push(t);continue}let o=this.players[t.owner].stats[t.def].weapons[t.wi];o&&(o.splash?this.splash(t.tx,t.ty,o,t.dmg,t.from,t.owner,n?n.id:0,t.uphill,n?this.flying(n):o.targets===`air`):n&&this.strike(n,o,t.dmg,t.from,t.owner,t.uphill))}this.projs=e}zoneTick(){if(this.zones.length){if(this.tick%10==0)for(let e of this.zones){if(e.k===`storm`){let t=Math.floor(e.power*100*10/this.data.ab.storm.duration);for(let n of this.near(e.x,e.y,e.r+o))n.kind===`unit`&&n.owner>=0&&u(n.x-e.x,n.y-e.y)<=e.r&&this.hurt(n,t,0,e.owner)}if(e.k===`miasma`){for(let t of this.near(e.x,e.y,e.r+o))if(t.kind===`unit`&&this.enemies(e.owner,t.owner)&&u(t.x-e.x,t.y-e.y)<=e.r){let n=Math.floor(e.power*100/2);(t.psnT<=this.tick||n>=t.psn)&&(t.psn=n,t.psnBy=e.owner),t.psnT=Math.max(t.psnT,this.tick+20)}}}this.zones=this.zones.filter(e=>e.until>this.tick)}}upkeep(){let e=this.data.r;for(let t of this.ents){if(t.dead||t.owner<0||!t.done||t.stasis>this.tick)continue;let n=this.D(t);if(t.psnT>this.tick){if(this.hurtRaw(t),t.dead)continue}else n.regen&&t.hp<n.hp&&(t.hp=Math.min(n.hp,t.hp+n.regen));n.race===`covenant`&&t.kind===`building`&&t.hp*3<n.hp&&t.hp>100&&(t.hp-=100),n.shield&&t.shield<n.shield&&this.tick-t.lastHit>e.shieldDelay&&(t.shield=Math.min(n.shield,t.shield+e.shieldRegen*(t.kind===`building`?2:1))),n.energy&&(t.cloak?(t.energy-=Math.floor(this.data.ab.cloak.power*100/2),t.energy<=0&&(t.energy=0,t.cloak=!1)):t.energy=Math.min(n.energy,t.energy+e.energyRegen))}}hurtRaw(e){e.lastHit=this.tick,this.lose(e,e.psn,0,e.psnBy)}look(){let e=this.map.w,t=this.map.h,n=this.ter.height;for(let e=0;e<this.vis.length;e++)this.vis[e].fill(0),this.det[e].fill(0);let r=(r,i,a,s,c,l)=>{let u=this.circles[Math.min(20,s)],d=Math.floor(i/o),f=Math.floor(a/o),p=this.vis[r],m=this.seen[r],h=this.det[r];for(let r=0;r<u.length;r+=2){let i=f+u[r];if(i<0||i>=t)continue;let a=Math.max(0,d-u[r+1]),o=Math.min(e-1,d+u[r+1]);for(let t=i*e+a,r=i*e+o;t<=r;t++)n[t]<=c&&(p[t]=1,m[t]=1,l&&(h[t]=1))}};for(let e of this.ents){if(e.dead||e.owner<0)continue;let t=this.D(e),i=t.fly&&e.kind===`unit`;r(this.players[e.owner].team,e.x,e.y,e.done?t.sight:3,i?9:Math.max(n[this.cell(e)],this.ter.ramp[this.cell(e)]?n[this.cell(e)]+1:0),t.detector&&e.done&&e.powered&&e.stasis<=this.tick)}for(let e of this.zones)e.k===`scan`&&r(this.players[e.owner].team,e.x,e.y,Math.floor(e.r/o),9,!0);this.memory.forEach((e,t)=>{for(let n of this.ents)!n.dead&&n.kind===`building`&&this.players[n.owner].team!==t&&this.visibleTo(t,n)&&e.set(n.id,{id:n.id,def:n.def,owner:n.owner,x:n.x,y:n.y,tx:n.tx,ty:n.ty});for(let[n,r]of e)!this.get(n)&&this.vis[t][this.cell(r)]&&e.delete(n)})}checkEnd(){let e=this.mission;for(let t of this.players)if(!t.out&&(!e||t.i!==0&&!e.def.bare.includes(t.i))&&!this.ents.some(e=>!e.dead&&e.owner===t.i&&e.kind===`building`)){t.out=!0;for(let e of this.ents)e.owner===t.i&&this.kill(e,0);this.events.push({k:`out`,p:t.i})}if(e){let t=e.tick(10);t>=0&&(this.over=!0,this.winner=t);return}if(this.setup.tutorial&&this.players.length<2)return;let t=new Set(this.players.filter(e=>!e.out).map(e=>e.team));t.size<=1&&(this.over=!0,this.winner=t.size?[...t][0]:-1)}hash(){let e=0x811c9dc5,t=t=>{e=Math.imul(e^t&65535,16777619),e=Math.imul(e^t>>>16&65535,16777619)};t(this.tick),t(this.rng.s),t(this.nextId);for(let e of this.players)t(e.shards),t(e.ichor),t(e.used),t(e.killed);for(let e of this.ents){t(e.id),t(e.x),t(e.y),t(e.hp),t(e.shield),t(e.energy),t(e.orders.length),t(e.target),t(e.amount),t(e.prog);for(let n of e.riders)t(n.id),t(n.hp),t(n.shield)}for(let e of this.projs)t(e.x),t(e.y);return this.mission&&t(this.mission.sum()),e>>>0}},yn=1e3,bn=1001,xn=1002,Sn=1003,Cn=1004,wn=1005,Tn=1006,En=1007,er=1008,tr=1009,nr=1010,rr=1011,ir=1012,ar=1013,or=1014,sr=1015,cr=1016,lr=1017,ur=1018,dr=1020,fr=35902,pr=35899,mr=1021,hr=1022,gr=1023,_r=1026,vr=1027,yr=1028,br=1029,xr=1030,Sr=1031,Cr=1033,wr=33776,Tr=33777,Er=33778,ei=33779,ti=35840,ni=35841,ri=35842,ii=35843,ai=36196,oi=37492,si=37496,ci=37488,li=37489,ui=37490,di=37491,fi=37808,pi=37809,mi=37810,hi=37811,gi=37812,_i=37813,vi=37814,yi=37815,bi=37816,xi=37817,Si=37818,Ci=37819,wi=37820,Ti=37821,Ei=36492,ea=36494,ta=36495,na=36283,ra=36284,ia=36285,aa=36286,oa=2300,sa=2301,ca=2302,la=2303,ua=2400,da=2401,fa=2402,pa=3200,ma=`srgb`,ha=`srgb-linear`,ga=`linear`,_a=`srgb`,va=7680,ya=35044,ba=35048,xa=2e3;function Sa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ca={};function wa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ta(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=Ta(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=Ta(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ea(...e){let t=e.join(` `);t in Ca||(Ca[t]=!0,K(...e))}var eo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},to=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},no=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ro=Math.PI/180,io=180/Math.PI;function ao(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(no[e&255]+no[e>>8&255]+no[e>>16&255]+no[e>>24&255]+`-`+no[t&255]+no[t>>8&255]+`-`+no[t>>16&15|64]+no[t>>24&255]+`-`+no[n&63|128]+no[n>>8&255]+`-`+no[n>>16&255]+no[n>>24&255]+no[r&255]+no[r>>8&255]+no[r>>16&255]+no[r>>24&255]).toLowerCase()}function oo(e,t,n){return Math.max(t,Math.min(n,e))}function so(e,t,n){return(1-n)*e+n*t}function co(e){return 2**Math.floor(Math.log2(e))}function lo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=oo(this.x,e.x,t.x),this.y=oo(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=oo(this.x,e,t),this.y=oo(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},uo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(oo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(po.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(po.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=oo(this.x,e.x,t.x),this.y=oo(this.y,e.y,t.y),this.z=oo(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=oo(this.x,e,t),this.y=oo(this.y,e,t),this.z=oo(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fo=new Y,po=new uo,mo=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ea(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ho.makeScale(e,t)),this}rotate(e){return Ea(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return Ea(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ho=new mo,go=new mo().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_o=new mo().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vo=function(){let e={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yo(e.r),e.g=yo(e.g),e.b=yo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bo(e.r),e.g=bo(e.g),e.b=bo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ga:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ha]:{primaries:t,whitePoint:r,transfer:ga,toXYZ:go,fromXYZ:_o,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ma},outputColorSpaceConfig:{drawingBufferColorSpace:ma}},[ma]:{primaries:t,whitePoint:r,transfer:_a,toXYZ:go,fromXYZ:_o,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ma}}}),e}();function yo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xo,So=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xo===void 0&&(xo=Sa(`canvas`)),xo.width=e.width,xo.height=e.height;let t=xo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yo(t[e]/255)*255):t[e]=yo(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Co=0,wo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(To(r[t].image)):e.push(To(r[t]))}else e=To(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function To(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?So.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var Eo=0,es=new Y,ts=class e extends to{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bn,i=bn,a=Tn,o=er,s=gr,c=tr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=ao(),this.name=``,this.source=new wo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mo,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(es).x}get height(){return this.source.getSize(es).y}get depth(){return this.source.getSize(es).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x-=Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case xn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y-=Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case xn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ts.DEFAULT_IMAGE=null,ts.DEFAULT_MAPPING=300,ts.DEFAULT_ANISOTROPY=1;var ns=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=oo(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=oo(this.x,e.x,t.x),this.y=oo(this.y,e.y,t.y),this.z=oo(this.z,e.z,t.z),this.w=oo(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=oo(this.x,e,t),this.y=oo(this.y,e,t),this.z=oo(this.z,e,t),this.w=oo(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rs=class extends to{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ns(0,0,e,t),this.scissorTest=!1,this.viewport=new ns(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ts({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},is=class extends rs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},as=class extends ts{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},os=class extends ts{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ss=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cs.setFromMatrixColumn(e,0).length(),i=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(us,e,ds)}lookAt(e,t,n){let r=this.elements;return ms.subVectors(e,t),ms.lengthSq()===0&&(ms.z=1),ms.normalize(),fs.crossVectors(n,ms),fs.lengthSq()===0&&(Math.abs(n.z)===1?ms.x+=1e-4:ms.z+=1e-4,ms.normalize(),fs.crossVectors(n,ms)),fs.normalize(),ps.crossVectors(ms,fs),r[0]=fs.x,r[4]=ps.x,r[8]=ms.x,r[1]=fs.y,r[5]=ps.y,r[9]=ms.y,r[2]=fs.z,r[6]=ps.z,r[10]=ms.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(r[0],r[1],r[2]).length(),o=cs.set(r[4],r[5],r[6]).length(),s=cs.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ls.copy(this);let c=1/a,l=1/o,u=1/s;return ls.elements[0]*=c,ls.elements[1]*=c,ls.elements[2]*=c,ls.elements[4]*=l,ls.elements[5]*=l,ls.elements[6]*=l,ls.elements[8]*=u,ls.elements[9]*=u,ls.elements[10]*=u,t.setFromRotationMatrix(ls),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cs=new Y,ls=new ss,us=new Y(0,0,0),ds=new Y(1,1,1),fs=new Y,ps=new Y,ms=new Y,hs=new ss,gs=new uo,_s=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(oo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-oo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(oo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-oo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(oo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-oo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gs.setFromEuler(this),this.setFromQuaternion(gs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER=`XYZ`;var vs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ys=0,bs=new Y,xs=new uo,Ss=new ss,Cs=new Y,ws=new Y,Ts=new Y,Es=new uo,ec=new Y(1,0,0),tc=new Y(0,1,0),nc=new Y(0,0,1),rc={type:`added`},ic={type:`removed`},ac={type:`childadded`,child:null},oc={type:`childremoved`,child:null},sc=!0,cc=!0,lc=class e extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ys++}),this.uuid=ao(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new _s,r=new uo,i=new Y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ss},normalMatrix:{value:new mo}}),this.matrix=new ss,this.matrixWorld=new ss,this.matrixAutoUpdate=sc,this.matrixWorldAutoUpdate=cc,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(ec,e)}rotateY(e){return this.rotateOnAxis(tc,e)}rotateZ(e){return this.rotateOnAxis(nc,e)}translateOnAxis(e,t){return bs.copy(e).applyQuaternion(this.quaternion),this.position.add(bs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ec,e)}translateY(e){return this.translateOnAxis(tc,e)}translateZ(e){return this.translateOnAxis(nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cs.copy(e):Cs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(ws,Cs,this.up):Ss.lookAt(Cs,ws,this.up),this.quaternion.setFromRotationMatrix(Ss),r&&(Ss.extractRotation(r.matrixWorld),xs.setFromRotationMatrix(Ss),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?q(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),ac.child=e,this.dispatchEvent(ac),ac.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ic),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),ac.child=e,this.dispatchEvent(ac),ac.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Ts),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Es,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ea(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ea(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ea(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ea(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),cc=e}};lc.DEFAULT_UP=new Y(0,1,0);var uc=class extends lc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},dc={type:`move`},fc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new uc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mc={h:0,s:0,l:0},hc={h:0,s:0,l:0};function gc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ma){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vo.workingColorSpace){return this.r=e,this.g=t,this.b=n,vo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vo.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=oo(t,0,1),n=oo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gc(i,r,e+1/3),this.g=gc(i,r,e),this.b=gc(i,r,e-1/3)}return vo.colorSpaceToWorking(this,r),this}setStyle(e,t=ma){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ma){let n=pc[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ma){return vo.workingToColorSpace(_c.copy(this),e),Math.round(oo(_c.r*255,0,255))*65536+Math.round(oo(_c.g*255,0,255))*256+Math.round(oo(_c.b*255,0,255))}getHexString(e=ma){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vo.workingColorSpace){vo.workingToColorSpace(_c.copy(this),t);let n=_c.r,r=_c.g,i=_c.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vo.workingColorSpace){return vo.workingToColorSpace(_c.copy(this),t),e.r=_c.r,e.g=_c.g,e.b=_c.b,e}getStyle(e=ma){vo.workingToColorSpace(_c.copy(this),e);let t=_c.r,n=_c.g,r=_c.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mc),this.setHSL(mc.h+e,mc.s+t,mc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mc),e.getHSL(hc),mc.s===0&&(mc.h=hc.h),hc.s===0&&(hc.h=mc.h);let n=so(mc.h,hc.h,t),r=so(mc.s,hc.s,t),i=so(mc.l,hc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_c=new X;X.NAMES=pc;var vc=class extends lc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yc=new Y,bc=new Y,xc=new Y,Sc=new Y,Cc=new Y,wc=new Y,Tc=new Y,Ec=new Y,el=new Y,tl=new Y,nl=new ns,rl=new ns,il=new ns,al=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yc.subVectors(e,t),r.cross(yc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yc.subVectors(r,t),bc.subVectors(n,t),xc.subVectors(e,t);let a=yc.dot(yc),o=yc.dot(bc),s=yc.dot(xc),c=bc.dot(bc),l=bc.dot(xc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sc)!==null&&Sc.x>=0&&Sc.y>=0&&Sc.x+Sc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Sc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Sc.x),s.addScaledVector(a,Sc.y),s.addScaledVector(o,Sc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return nl.setScalar(0),rl.setScalar(0),il.setScalar(0),nl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nl,i.x),a.addScaledVector(rl,i.y),a.addScaledVector(il,i.z),a}static isFrontFacing(e,t,n,r){return yc.subVectors(n,t),bc.subVectors(e,t),yc.cross(bc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yc.subVectors(this.c,this.b),bc.subVectors(this.a,this.b),yc.cross(bc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Cc.subVectors(r,n),wc.subVectors(i,n),Ec.subVectors(e,n);let s=Cc.dot(Ec),c=wc.dot(Ec);if(s<=0&&c<=0)return t.copy(n);el.subVectors(e,r);let l=Cc.dot(el),u=wc.dot(el);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Cc,a);tl.subVectors(e,i);let f=Cc.dot(tl),p=wc.dot(tl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Tc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Tc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Cc,a).addScaledVector(wc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ol=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cl):cl.fromBufferAttribute(r,t),cl.applyMatrix4(e.matrixWorld),this.expandByPoint(cl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,cl),cl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gl),_l.subVectors(this.max,gl),ul.subVectors(e.a,gl),dl.subVectors(e.b,gl),fl.subVectors(e.c,gl),!xl(bl,ul,dl,fl,_l)))return!1;pl.subVectors(dl,ul),ml.subVectors(fl,dl),hl.subVectors(ul,fl);let t=[0,-pl.z,pl.y,0,-ml.z,ml.y,0,-hl.z,hl.y,pl.z,0,-pl.x,ml.z,0,-ml.x,hl.z,0,-hl.x,-pl.y,pl.x,0,-ml.y,ml.x,0,-hl.y,hl.x,0];return xl(t,ul,dl,fl,_l)?(vl.crossVectors(pl,ml),t=[vl.x,vl.y,vl.z],xl(t,ul,dl,fl,_l)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sl=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],cl=new Y,ll=new ol,ul=new Y,dl=new Y,fl=new Y,pl=new Y,ml=new Y,hl=new Y,gl=new Y,_l=new Y,vl=new Y,yl=new Y,bl=[1,0,0,0,1,0,0,0,1];function xl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){yl.fromArray(e,a);let o=i.x*Math.abs(yl.x)+i.y*Math.abs(yl.y)+i.z*Math.abs(yl.z),s=t.dot(yl),c=n.dot(yl),l=r.dot(yl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sl=new Y,Cl=new J,wl=0,Tl=class extends to{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=sr,this.version=0,this._normalizationScale=e===void 0?void 0:lo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix4(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyNormalMatrix(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.transformDirection(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=lo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=lo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},El=class extends Tl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eu=class extends Tl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tu=class extends Tl{constructor(e,t,n){super(new Float32Array(e),t,n)}},nu=new ol,ru=new Y,iu=new Y,au=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ru.subVectors(e,this.center);let t=ru.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ru,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ru.copy(e.center).add(iu)),this.expandByPoint(ru.copy(e.center).sub(iu)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ou=0,su=new ss,cu=new lc,lu=new Y,uu=new ol,du=new ol,fu=new Y,pu=new Y,mu=new Y,hu=class e extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ao(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eu:El)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new mo().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return su.makeRotationFromQuaternion(e),this.applyMatrix4(su),this}rotateX(e){return su.makeRotationX(e),this.applyMatrix4(su),this}rotateY(e){return su.makeRotationY(e),this.applyMatrix4(su),this}rotateZ(e){return su.makeRotationZ(e),this.applyMatrix4(su),this}translate(e,t,n){return su.makeTranslation(e,t,n),this.applyMatrix4(su),this}scale(e,t,n){return su.makeScale(e,t,n),this.applyMatrix4(su),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lu).negate(),this.translate(lu.x,lu.y,lu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ol);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uu.setFromBufferAttribute(n),this.morphTargetsRelative?(pu.addVectors(this.boundingBox.min,uu.min),mu.addVectors(this.boundingBox.max,uu.max),this.boundingBox.expandByPoint(pu),this.boundingBox.expandByPoint(mu)):(this.boundingBox.expandByPoint(uu.min),this.boundingBox.expandByPoint(uu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new au);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(uu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];du.setFromBufferAttribute(n),this.morphTargetsRelative?(pu.addVectors(uu.min,du.min),mu.addVectors(uu.max,du.max),uu.expandByPoint(pu),uu.expandByPoint(mu)):(uu.expandByPoint(du.min),uu.expandByPoint(du.max))}uu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fu.fromBufferAttribute(a,t),o&&(lu.fromBufferAttribute(e,t),fu.add(lu)),r=Math.max(r,n.distanceToSquared(fu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Tl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new J,p=new J,m=new J,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Tl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fu.fromBufferAttribute(e,t),fu.normalize(),e.setXYZ(t,fu.x,fu.y,fu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Tl(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gu=new Y,_u=new Y,vu=new mo,yu=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gu.subVectors(n,t).cross(_u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vu.getNormalMatrix(e),r=this.coplanarPoint(gu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bu=0,xu=class extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ao(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Su=new Y,Cu=new Y,wu=new Y,Tu=new Y,Eu=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Su)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Su.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Su.copy(this.origin).addScaledVector(this.direction,t),Su.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cu.copy(e).add(t).multiplyScalar(.5),wu.copy(t).sub(e).normalize(),Tu.copy(this.origin).sub(Cu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wu),o=Tu.dot(this.direction),s=-Tu.dot(wu),c=Tu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cu).addScaledVector(wu,d),f}intersectSphere(e,t){if(e.radius<0)return null;Su.subVectors(e.center,this.origin);let n=Su.dot(this.direction),r=Su.dot(Su)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Su)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,P=E-te*D,ie=O-N*A,ae=k-te*A,oe=j-N*M,F=ee-te*M,se=oe*ae-F*ie,ce=re*F-P*oe,I=ie*P-ae*re;if(r){if(se<0||ce<0||I<0)return null}else if((se<0||ce<0||I<0)&&(se>0||ce>0||I>0))return null;let le=se+ce+I;if(le===0)return null;let ue=ne*(se*D+ce*A+I*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ed=class extends xu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},td=new ss,nd=new Eu,rd=new au,id=new Y,ad=new Y,od=new Y,sd=new Y,cd=new Y,ld=new Y,ud=new Y,dd=new J,fd=new J,pd=new J,md=new ns,hd=new ns,gd=new Y,_d=new Y,vd=class extends lc{constructor(e=new hu,t=new ed){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(md.fromBufferAttribute(a[e],t),o?hd.addScaledVector(md,r):hd.addScaledVector(md.sub(n),r))}n.add(hd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rd.copy(n.boundingSphere),rd.applyMatrix4(i),nd.copy(e.ray).recast(e.near),rd.containsPoint(nd.origin)===!1&&(nd.intersectSphere(rd,id)===null||nd.origin.distanceToSquared(id)>(e.far-e.near)**2)||(td.copy(i).invert(),nd.copy(e.ray).applyMatrix4(td),(n.boundingBox===null||nd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=yd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=yd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=yd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=yd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ad),e.getVertexAttribute(`position`,c,od),e.getVertexAttribute(`position`,l,sd);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_d.copy(s),_d.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_d);return c<n.near||c>n.far?null:{distance:c,point:_d.clone(),object:e}}(e,t,n,r,ad,od,sd,gd);if(u){let t=new Y;al.getBarycoord(gd,ad,od,sd,t),i&&(e.getVertexAttribute(`uv`,s,dd),e.getVertexAttribute(`uv`,c,fd),e.getVertexAttribute(`uv`,l,pd),u.uv=new J().addScaledVector(dd,t.x).addScaledVector(fd,t.y).addScaledVector(pd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,dd),e.getVertexAttribute(`uv1`,c,fd),e.getVertexAttribute(`uv1`,l,pd),u.uv1=new J().addScaledVector(dd,t.x).addScaledVector(fd,t.y).addScaledVector(pd,t.z)),o&&(e.getVertexAttribute(`normal`,s,cd),e.getVertexAttribute(`normal`,c,ld),e.getVertexAttribute(`normal`,l,ud),u.normal=new Y().addScaledVector(cd,t.x).addScaledVector(ld,t.y).addScaledVector(ud,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Y,materialIndex:0};al.getNormal(ad,od,sd,n.normal),u.face=n,u.barycoord=t}return u}var bd=class extends ts{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sn,l=Sn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=class extends Tl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sd=new ss,Cd=new ss,wd=[],Td=new ol,Ed=new ss,ef=new vd,tf=new au,nf=class extends vd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ol),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sd),Td.copy(e.boundingBox).applyMatrix4(Sd),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new au),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sd),tf.copy(e.boundingSphere).applyMatrix4(Sd),this.boundingSphere.union(tf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ef.geometry=this.geometry,ef.material=this.material,ef.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tf.copy(this.boundingSphere),tf.applyMatrix4(n),e.ray.intersectsSphere(tf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Sd),Cd.multiplyMatrices(n,Sd),ef.matrixWorld=Cd,ef.raycast(e,wd);for(let e=0,n=wd.length;e<n;e++){let n=wd[e];n.instanceId=i,n.object=this,t.push(n)}wd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bd(new Float32Array(r*this.count),r,this.count,yr,sr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rf=new au,af=new J(.5,.5),of=new Y,sf=class{constructor(e=new yu,t=new yu,n=new yu,r=new yu,i=new yu,a=new yu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rf)}intersectsSprite(e){return rf.center.set(0,0,0),rf.radius=.7071067811865476+af.distanceTo(e.center),rf.applyMatrix4(e.matrixWorld),this.intersectsSphere(rf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(of.x=r.normal.x>0?e.max.x:e.min.x,of.y=r.normal.y>0?e.max.y:e.min.y,of.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(of)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new ss,lf=class e{constructor(){this.coordinateSystem=xa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sf),n[e].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uf=class extends xu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new ss,ff=new Eu,pf=new au,mf=new Y,hf=class extends lc{constructor(e=new hu,t=new uf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pf.copy(n.boundingSphere),pf.applyMatrix4(r),pf.radius+=i,e.ray.intersectsSphere(pf)===!1)return;df.copy(r).invert(),ff.copy(e.ray).applyMatrix4(df);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mf.fromBufferAttribute(l,n),gf(mf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mf.fromBufferAttribute(l,a),gf(mf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gf(e,t,n,r,i,a,o){let s=ff.distanceSqToPoint(e);if(s<n){let n=new Y;ff.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _f=class extends ts{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vf=class extends ts{constructor(e,t,n=or,r,i,a,o=Sn,s=Sn,c,l=_r,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yf=class extends vf{constructor(e,t=or,n=301,r,i,a=Sn,o=Sn,s,c=_r){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bf=class extends ts{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xf=class e extends hu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tu(c,3)),this.setAttribute(`normal`,new tu(l,3)),this.setAttribute(`uv`,new tu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sf=class e extends hu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Y,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new tu(a,3)),this.setAttribute(`normal`,new tu(o,3)),this.setAttribute(`uv`,new tu(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cf=class e extends hu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Y,_=new Y,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new tu(u,3)),this.setAttribute(`normal`,new tu(d,3)),this.setAttribute(`uv`,new tu(f,2));function _(n){let i=p,a=new J,m=new Y,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wf=class e extends Cf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tf=class e extends hu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new Y,r=new Y,i=new Y;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new Y;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new Y;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new Y,t=new Y,n=new Y,r=new Y,o=new J,s=new J,c=new J;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new tu(i,3)),this.setAttribute(`normal`,new tu(i.slice(),3)),this.setAttribute(`uv`,new tu(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ef=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){K(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new J:new Y);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new ss;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(oo(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(oo(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ep=class extends Ef{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new J){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tp=class extends ep{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function np(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rp=new Y,ip=new Y,ap=new np,op=new np,sp=new np,cp=class extends Ef{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ip.subVectors(n[0],n[1]).add(n[0]),s=ip);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(rp.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=rp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ap.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),op.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),sp.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ap.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),op.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),sp.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ap.calc(o),op.calc(o),sp.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function up(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function dp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var fp=class extends Ef{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(dp(e,n.x,r.x,i.x,a.x),dp(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pp=class extends Ef{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(dp(e,n.x,r.x,i.x,a.x),dp(e,n.y,r.y,i.y,a.y),dp(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mp=class extends Ef{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hp=class extends Ef{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Y){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gp=class extends Ef{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(up(e,n.x,r.x,i.x),up(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_p=class extends Ef{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2;return t.set(up(e,n.x,r.x,i.x),up(e,n.y,r.y,i.y),up(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vp=class extends Ef{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new J){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(lp(a,o.x,s.x,c.x,l.x),lp(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}},yp=Object.freeze({__proto__:null,ArcCurve:tp,CatmullRomCurve3:cp,CubicBezierCurve:fp,CubicBezierCurve3:pp,EllipseCurve:ep,LineCurve:mp,LineCurve3:hp,QuadraticBezierCurve:gp,QuadraticBezierCurve3:_p,SplineCurve:vp}),bp=class extends Ef{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xp=class extends bp{constructor(e){super(),this.type=`Path`,this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mp(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gp(this.currentPoint.clone(),new J(e,t),new J(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fp(this.currentPoint.clone(),new J(e,t),new J(n,r),new J(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ep(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sp=class extends xp{constructor(e){super(e),this.uuid=ao(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xp().fromJSON(n))}return this}};function Cp(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cm(o))}i.sort(im);for(let e=0;e<i.length;e++)n=am(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ep(a,o,n,s,c,l,0),o}function wp(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ym(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ym(i/r|0,e[i],e[i+1],a);return a&&pm(a,a.next)&&(bm(a),a=a.next),a}function Tp(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pm(n,n.next)||fm(n.prev,n,n.next)===0)){if(bm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ep(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=sm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?tm(e,r,i,a):em(e))t.push(c.i,e.i,l.i),bm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nm(Tp(e),t),Ep(e,t,n,r,i,a,2)):o===2&&rm(e,t,n,r,i,a):Ep(Tp(e),t,n,r,i,a,1);break}}}function em(e){let t=e.prev,n=e.next;if(fm(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&um(r,o,i,s,a,c,p.x,p.y)&&fm(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tm(e,t,n,r){let i=e.prev,a=e.next;if(fm(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=sm(f,p,t,n,r),_=sm(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&um(o,l,s,u,c,d,v.x,v.y)&&fm(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&um(o,l,s,u,c,d,y.x,y.y)&&fm(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&um(o,l,s,u,c,d,v.x,v.y)&&fm(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&um(o,l,s,u,c,d,y.x,y.y)&&fm(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pm(r,i)&&mm(r,n,n.next,i)&&_m(r,i)&&_m(i,r)&&(t.push(r.i,n.i,i.i),bm(n),bm(n.next),n=e=i),n=n.next}while(n!==e);return Tp(n)}function rm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&dm(o,e)){let s=vm(o,e);o=Tp(o,o.next),s=Tp(s,s.next),Ep(o,t,n,r,i,a,0),Ep(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function im(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function am(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pm(e,n))return n;do{if(pm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_m(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&om(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=vm(n,e);return Tp(r,r.next),Tp(n,n.next)}function om(e,t){return fm(e.prev,e,t.prev)<0&&fm(t.next,e,e.next)<0}function sm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function um(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lm(e,t,n,r,i,a,o,s)}function dm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(_m(e,t)&&_m(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(fm(e.prev,e,t.prev)||fm(e,t.prev,t))||pm(e,t)&&fm(e.prev,e,e.next)>0&&fm(t.prev,t,t.next)>0)}function fm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pm(e,t){return e.x===t.x&&e.y===t.y}function mm(e,t,n,r){let i=gm(fm(e,t,n)),a=gm(fm(e,t,r)),o=gm(fm(n,r,e)),s=gm(fm(n,r,t));return!!(i!==a&&o!==s||i===0&&hm(e,n,t)||a===0&&hm(e,r,t)||o===0&&hm(n,e,r)||s===0&&hm(n,t,r))}function hm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gm(e){return e>0?1:e<0?-1:0}function _m(e,t){return fm(e.prev,e,e.next)<0?fm(e,t,e.next)>=0&&fm(e,e.prev,t)>=0:fm(e,t,e.prev)<0||fm(e,e.next,t)<0}function vm(e,t){let n=xm(e.i,e.x,e.y),r=xm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ym(e,t,n,r){let i=xm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Sm=class{static triangulate(e,t,n=2){return Cp(e,t,n)}},Cm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wm(e),Tm(n,e);let a=e.length;t.forEach(wm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Tm(n,t[e]);let o=Sm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Tm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Em=class e extends hu{constructor(e=new Sp([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new tu(r,3)),this.setAttribute(`uv`,new tu(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?eh:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Y,b=new Y,x=new Y}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Cm.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Cm.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||q(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new J(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new J(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=Cm.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=Cm.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];ae(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;P(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];P(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function P(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function oe(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yp[i.type]().fromJSON(i)),new e(r,t.options)}},eh={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new J(a,o),new J(s,c),new J(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-d),new J(f,1-m),new J(h,1-_)]:[new J(s,1-c),new J(u,1-d),new J(p,1-m),new J(g,1-_)]}},th=class e extends Tf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nh=class e extends Tf{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},rh=class e extends hu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tu(p,3)),this.setAttribute(`normal`,new tu(m,3)),this.setAttribute(`uv`,new tu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ih=class e extends hu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new J;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new tu(s,3)),this.setAttribute(`normal`,new tu(c,3)),this.setAttribute(`uv`,new tu(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ah=class e extends hu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new tu(p,3)),this.setAttribute(`normal`,new tu(m,3)),this.setAttribute(`uv`,new tu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},oh=class e extends hu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Y,f=new Y,p=new Y;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new tu(c,3)),this.setAttribute(`normal`,new tu(l,3)),this.setAttribute(`uv`,new tu(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lh(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ch(e){let t={};for(let n=0;n<e.length;n++){let r=sh(e[n]);for(let e in r)t[e]=r[e]}return t}function lh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vo.workingColorSpace}var dh={clone:sh,merge:ch},fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ph=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mh=class extends xu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fh,this.fragmentShader=ph,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ns().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new mo().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ss().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hh=class extends mh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gh=class extends xu{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new X(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_h=class extends xu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pa,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends xu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sh=class extends xh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ua,endingEnd:ua}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case da:i=e,o=2*t-n;break;case fa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case da:a=e,s=2*n-t;break;case fa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ch=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wh=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Th=class extends xh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tg(n,t,g,y,r);i[p]=Eh(x,o,_,b,m)}return i}};function Eh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Eh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ng=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yh(t,this.TimeBufferType),this.values=yh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yh(e.times,Array),values:yh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bh(e.settings)&&(n.settings={inTangents:yh(e.settings.inTangents,Array),outTangents:yh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case la:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bh(this.settings)&&(rg(this.settings.inTangents,e),rg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bh(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ca,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ig(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ng.prototype.ValueTypeName=``,ng.prototype.TimeBufferType=Float32Array,ng.prototype.ValueBufferType=Float32Array,ng.prototype.DefaultInterpolation=sa;var ag=class extends ng{constructor(e,t,n){super(e,t,n)}};ag.prototype.ValueTypeName=`bool`,ag.prototype.ValueBufferType=Array,ag.prototype.DefaultInterpolation=oa,ag.prototype.InterpolantFactoryMethodLinear=void 0,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};og.prototype.ValueTypeName=`color`;var sg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`number`;var cg=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)uo.slerpFlat(i,0,a,c-o,a,c,s);return i}},lg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cg(this.times,this.values,this.getValueSize(),e)}};lg.prototype.ValueTypeName=`quaternion`,lg.prototype.InterpolantFactoryMethodSmooth=void 0;var ug=class extends ng{constructor(e,t,n){super(e,t,n)}};ug.prototype.ValueTypeName=`string`,ug.prototype.ValueBufferType=Array,ug.prototype.DefaultInterpolation=oa,ug.prototype.InterpolantFactoryMethodLinear=void 0,ug.prototype.InterpolantFactoryMethodSmooth=void 0;var dg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};dg.prototype.ValueTypeName=`vector`;var fg=class extends lc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pg=class extends fg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(lc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mg=new ss,hg=new Y,gg=new Y,_g=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=tr,this.map=null,this.mapPass=null,this.matrix=new ss,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sf,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new ns(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hg.setFromMatrixPosition(e.matrixWorld),t.position.copy(hg),gg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vg=new Y,yg=new uo,bg=new Y,xg=class extends lc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ss,this.projectionMatrix=new ss,this.projectionMatrixInverse=new ss,this.coordinateSystem=xa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vg,yg,bg),bg.x===1&&bg.y===1&&bg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vg,yg,bg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vg,yg,bg),bg.x===1&&bg.y===1&&bg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vg,yg,bg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sg=new Y,Cg=new J,wg=new J,Tg=class extends xg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sg.x,Sg.y).multiplyScalar(-e/Sg.z),Sg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sg.x,Sg.y).multiplyScalar(-e/Sg.z)}getViewSize(e,t){return this.getViewBounds(e,Cg,wg),t.subVectors(wg,Cg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eg=class extends _g{constructor(){super(new Tg(90,1,.5,500)),this.isPointLightShadow=!0}},e_=class extends fg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Eg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},t_=class extends xg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},n_=class extends _g{constructor(){super(new t_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},r_=class extends fg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(lc.DEFAULT_UP),this.updateMatrix(),this.target=new lc,this.shadow=new n_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},i_=-90,a_=1,o_=class extends lc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tg(i_,a_,e,t);r.layers=this.layers,this.add(r);let i=new Tg(i_,a_,e,t);i.layers=this.layers,this.add(i);let a=new Tg(i_,a_,e,t);a.layers=this.layers,this.add(a);let o=new Tg(i_,a_,e,t);o.layers=this.layers,this.add(o);let s=new Tg(i_,a_,e,t);s.layers=this.layers,this.add(s);let c=new Tg(i_,a_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},s_=class extends Tg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},c_=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=l_.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function l_(){this._document.hidden===!1&&this.reset()}var u_=RegExp(`[\\[\\]\\.:\\/]`,`g`),d_=`[^\\[\\]\\.:\\/]`,f_=`((?:WC+[\\/:])*)`.replace(`WC`,d_),p_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,d_),m_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,d_),h_=RegExp(`^`+f_+`([^\\[\\]:\\/]+)?`+p_+m_+`$`),g_=[`material`,`materials`,`bones`,`map`],__=[`__proto__`,`constructor`,`prototype`],v_=class{constructor(e,t,n){let r=n||y_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},y_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(u_,``)}static parseTrackName(e){let t=h_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);g_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(__.includes(r)||__.includes(n.objectIndex)||__.includes(i)||__.includes(a)){q(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){q(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){q(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};y_.Composite=v_,y_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},y_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},y_.prototype.GetterByBindingType=[y_.prototype._getValue_direct,y_.prototype._getValue_array,y_.prototype._getValue_arrayElement,y_.prototype._getValue_toArray],y_.prototype.SetterByBindingTypeAndVersioning=[[y_.prototype._setValue_direct,y_.prototype._setValue_direct_setNeedsUpdate,y_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[y_.prototype._setValue_array,y_.prototype._setValue_array_setNeedsUpdate,y_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[y_.prototype._setValue_arrayElement,y_.prototype._setValue_arrayElement_setNeedsUpdate,y_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[y_.prototype._setValue_fromArray,y_.prototype._setValue_fromArray_setNeedsUpdate,y_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new ss,x_=class{constructor(e,t,n=0,r=1/0){this.ray=new Eu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):q(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return b_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(b_),this}intersectObject(e,t=!0,n=[]){return C_(e,this,n,t),n.sort(S_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)C_(e[r],this,n,t);return n.sort(S_),n}};function S_(e,t){return e.distance-t.distance}function C_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)C_(r[e],t,n,!0)}}function w_(e,t,n,r){let i=function(e){switch(e){case tr:case nr:return{byteLength:1,components:1};case ir:case rr:case cr:return{byteLength:2,components:1};case lr:case ur:return{byteLength:2,components:4};case or:case ar:case sr:return{byteLength:4,components:1};case fr:case pr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case mr:return e*t;case yr:case br:return e*t/i.components*i.byteLength;case xr:case Sr:return e*t*2/i.components*i.byteLength;case hr:return e*t*3/i.components*i.byteLength;case gr:case Cr:return e*t*4/i.components*i.byteLength;case wr:case Tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Er:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ni:case ii:return Math.max(e,16)*Math.max(t,8)/4;case ti:case ri:return Math.max(e,8)*Math.max(t,8)/2;case ai:case oi:case ci:case li:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case si:case ui:case di:case fi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _i:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Si:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ci:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ti:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ei:case ea:case ta:return Math.ceil(e/4)*Math.ceil(t/4)*16;case na:case ra:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ia:case aa:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function T_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function E_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var e1={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},t1=class extends is{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _f(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xf(5,5,5),i=new mh({name:`CubemapFromEquirect`,uniforms:sh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tn),new o_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},n1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new o_(1,10,null),this._boxMesh=new vd(new xf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=o1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function r1(e,t,n){return new t1(e,{minFilter:er,generateMipmaps:t,type:cr,colorSpace:ha,depthBuffer:n})}function i1(e,t,n){return new mh({name:e,uniforms:t,vertexShader:e1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function a1(e){return i1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function o1(e){return i1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s1=256,c1=256,l1=512,u1=class{constructor(e){this._cubeMapGenerator=new n1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(co(6/i),16),s1),o=Math.min(2*a,c1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=r1(a,!1,!1),n.texture.minFilter=Tn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(co(n),c1),l1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=r1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mo},alphaMap:{value:null},alphaMapTransform:{value:new mo},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mo}},envmap:{envMap:{value:null},envMapRotation:{value:new mo},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mo}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mo}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mo},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mo},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mo},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mo}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mo}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mo}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mo},alphaTest:{value:0},uvTransform:{value:new mo}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mo},alphaMap:{value:null},alphaMapTransform:{value:new mo},alphaTest:{value:0}}},d1={basic:{uniforms:ch([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:e1.meshbasic_vert,fragmentShader:e1.meshbasic_frag},lambert:{uniforms:ch([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:e1.meshlambert_vert,fragmentShader:e1.meshlambert_frag},phong:{uniforms:ch([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:e1.meshphong_vert,fragmentShader:e1.meshphong_frag},standard:{uniforms:ch([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:e1.meshphysical_vert,fragmentShader:e1.meshphysical_frag},toon:{uniforms:ch([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new X(0)}}]),vertexShader:e1.meshtoon_vert,fragmentShader:e1.meshtoon_frag},matcap:{uniforms:ch([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:e1.meshmatcap_vert,fragmentShader:e1.meshmatcap_frag},points:{uniforms:ch([Z.points,Z.fog]),vertexShader:e1.points_vert,fragmentShader:e1.points_frag},dashed:{uniforms:ch([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:e1.linedashed_vert,fragmentShader:e1.linedashed_frag},depth:{uniforms:ch([Z.common,Z.displacementmap]),vertexShader:e1.depth_vert,fragmentShader:e1.depth_frag},normal:{uniforms:ch([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:e1.meshnormal_vert,fragmentShader:e1.meshnormal_frag},sprite:{uniforms:ch([Z.sprite,Z.fog]),vertexShader:e1.sprite_vert,fragmentShader:e1.sprite_frag},background:{uniforms:{uvTransform:{value:new mo},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:e1.background_vert,fragmentShader:e1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mo}},vertexShader:e1.backgroundCube_vert,fragmentShader:e1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:e1.cube_vert,fragmentShader:e1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:e1.equirect_vert,fragmentShader:e1.equirect_frag},distance:{uniforms:ch([Z.common,Z.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:e1.distance_vert,fragmentShader:e1.distance_frag},shadow:{uniforms:ch([Z.lights,Z.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:e1.shadow_vert,fragmentShader:e1.shadow_frag}};d1.physical={uniforms:ch([d1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mo},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mo},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mo},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mo},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mo},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mo},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mo},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mo},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mo},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mo},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mo},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mo},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mo}}]),vertexShader:e1.meshphysical_vert,fragmentShader:e1.meshphysical_frag};var f1={r:0,b:0,g:0},p1=new ss,m1=new mo;m1.set(-1,0,0,0,1,0,0,0,1);function h1(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new u1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(f1,uh(e)),n.buffers.color.setClear(f1.r,f1.g,f1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new vd(new xf(1,1,1),new mh({name:`BackgroundCubeMaterial`,uniforms:sh(d1.backgroundCube.uniforms),vertexShader:d1.backgroundCube.vertexShader,fragmentShader:d1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m1),l.material.toneMapped=vo.getTransfer(i.colorSpace)!==_a,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vd(new rh(2,2),new mh({name:`BackgroundMaterial`,uniforms:sh(d1.background.uniforms),vertexShader:d1.background.vertexShader,fragmentShader:d1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vo.getTransfer(i.colorSpace)!==_a,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function g1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function v1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(K(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function y1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yu,s=new mo,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var b1=256,x1=3,S1=20,C1=256,w1=16,T1=3,E1=new Y,e0=new X,t0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new n1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=E1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(e0));let h=new o_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(b1,co(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?b1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=r1(e,!1,!1),n=Math.log2(e)-x1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=r1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=i1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/w1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-T1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(C1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function n0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new t0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new t0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new t1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function r0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ea(`WebGLRenderer: `+e+` extension not supported.`),t}}}function i0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eu:El)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function a0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function o0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r)}}}}function s0(e,t,n){let r=new WeakMap,i=new ns;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new as(h,p,m,u);g.type=sr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new J(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function c0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var l0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function u0(e,t,n,r,i,a){let o=new is(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hu;u.setAttribute(`position`,new tu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new tu([0,2,0,0,2,0],2));let d=new hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vd(u,d),p=new t_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new is(t,n,{type:cr,depthBuffer:!1,stencilBuffer:!1}),c=new is(t,n,{type:cr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vf(t,n),a===!0&&(l.format=vr,l.type=dr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=l0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var d0=new ts,f0=new vf(1,1),p0=new yf(1),m0=new as,h0=new os,g0=new _f,_0=[],v0=[],y0=new Float32Array(16),b0=new Float32Array(9),x0=new Float32Array(4);function S0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_0[i];if(a===void 0&&(a=new Float32Array(i),_0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function C0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function w0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function T0(e,t){let n=v0[t];n===void 0&&(n=new Int32Array(t),v0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function E0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C0(n,t))return;e.uniform2fv(this.addr,t),w0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(C0(n,t))return;e.uniform3fv(this.addr,t),w0(n,t)}}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C0(n,t))return;e.uniform4fv(this.addr,t),w0(n,t)}}function rv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),w0(n,t)}else{if(C0(n,r))return;x0.set(r),e.uniformMatrix2fv(this.addr,!1,x0),w0(n,r)}}function iv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),w0(n,t)}else{if(C0(n,r))return;b0.set(r),e.uniformMatrix3fv(this.addr,!1,b0),w0(n,r)}}function av(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),w0(n,t)}else{if(C0(n,r))return;y0.set(r),e.uniformMatrix4fv(this.addr,!1,y0),w0(n,r)}}function ov(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C0(n,t))return;e.uniform2iv(this.addr,t),w0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C0(n,t))return;e.uniform3iv(this.addr,t),w0(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C0(n,t))return;e.uniform4iv(this.addr,t),w0(n,t)}}function uv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C0(n,t))return;e.uniform2uiv(this.addr,t),w0(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C0(n,t))return;e.uniform3uiv(this.addr,t),w0(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C0(n,t))return;e.uniform4uiv(this.addr,t),w0(n,t)}}function mv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mv(f0):d0,n.setTexture2D(t||a,i)}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||h0,i)}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mv(p0):g0,n.setTextureCube(t||a,i)}function vv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||m0,i)}function yv(e,t){e.uniform1fv(this.addr,t)}function bv(e,t){let n=S0(t,this.size,2);e.uniform2fv(this.addr,n)}function xv(e,t){let n=S0(t,this.size,3);e.uniform3fv(this.addr,n)}function Sv(e,t){let n=S0(t,this.size,4);e.uniform4fv(this.addr,n)}function Cv(e,t){let n=S0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wv(e,t){let n=S0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tv(e,t){let n=S0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ev(e,t){e.uniform1iv(this.addr,t)}function ey(e,t){e.uniform2iv(this.addr,t)}function ty(e,t){e.uniform3iv(this.addr,t)}function ny(e,t){e.uniform4iv(this.addr,t)}function ry(e,t){e.uniform1uiv(this.addr,t)}function iy(e,t){e.uniform2uiv(this.addr,t)}function ay(e,t){e.uniform3uiv(this.addr,t)}function oy(e,t){e.uniform4uiv(this.addr,t)}function sy(e,t,n){let r=this.cache,i=t.length,a=T0(n,i),o;C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mv(f0):d0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cy(e,t,n){let r=this.cache,i=t.length,a=T0(n,i);C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||h0,a[e])}function ly(e,t,n){let r=this.cache,i=t.length,a=T0(n,i),o;C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mv(p0):g0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uy(e,t,n){let r=this.cache,i=t.length,a=T0(n,i);C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||m0,a[e])}var dy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return E0;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return rv;case 35675:return iv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return sv;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}(t.type)}},fy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return yv;case 35664:return bv;case 35665:return xv;case 35666:return Sv;case 35674:return Cv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return ry;case 36294:return iy;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return uy}}(t.type)}},py=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},my=/(\w+)(\])?(\[|\.)?/g;function hy(e,t){e.seq.push(t),e.map[t.id]=t}function gy(e,t,n){let r=e.name,i=r.length;for(my.lastIndex=0;;){let a=my.exec(r),o=my.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){hy(n,l===void 0?new dy(s,e,t):new fy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new py(s),hy(n,e)),n=e}}}var _y=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);gy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function vy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var yy=37297,by=0,xy=new mo;function Sy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Cy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},wy=new Y;function Ty(e){return e!==``}function Ey(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function n2(e){return e.replace(t2,r2)}function r2(e,t){let n=e1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n2(n)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a2(e){return e.replace(i2,o2)}function o2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l2={302:`ENVMAP_MODE_REFRACTION`},u2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ty).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ty).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ty).join(`
`)).length>0&&(g+=`
`)):(h=[s2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ty).join(`
`),g=[s2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:e1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Cy[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,e1.colorspace_pars_fragment,function(e,t){let n=function(e){vo._getMatrix(xy,vo.workingColorSpace,e);let t=`mat3( ${xy.elements.map(e=>e.toFixed(4))} )`;switch(vo.getTransfer(e)){case ga:return[t,`LinearTransferOETF`];case _a:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vo.getLuminanceCoefficients(wy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wy.x.toFixed(4)}, ${wy.y.toFixed(4)}, ${wy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ty).join(`
`)),o=n2(o),o=Ey(o,n),o=e2(o,n),s=n2(s),s=Ey(s,n),s=e2(s,n),o=a2(o),s=a2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=vy(i,i.VERTEX_SHADER,v),x=vy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Sy(i,b,`vertex`),n=Sy(i,x,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _y(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,yy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f2=0,p2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m2(e),t.set(e,n)),n}},m2=class{constructor(e){this.id=f2++,this.code=e,this.usedTimes=0}};function h2(e,t,n,r,i,a){let o=new vs,s=new p2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=d1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,I=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,B=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,et=_e&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?st.length-1:null,envMapSize:P?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:I,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:B,transmission:_e,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&vo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&vo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=d1[t];n=dh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_2),r.length>1&&r.sort(t||v2),i.length>1&&i.sort(t||v2)}}}function b2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y2,e.set(t,[i])):n>=r.length?(i=new y2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new X};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}var S2=0;function C2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w2(e){let t=new x2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Y,a=new ss,o=new ss;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T2(e){let t=new w2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T2(e),t.set(n,[a])):r>=i.length?(a=new T2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n4=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],r4=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],i4=new ss,a4=new Y,o4=new Y;function s4(e,t,n){let r=new sf,i=new J,a=new J,o=new ns,s=new _h,c=new vh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new mh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:e4,fragmentShader:t4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new hu;m.setAttribute(`position`,new Tl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new vd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new is(i.x,i.y,{format:xr,type:cr,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vf(i.x,i.y,sr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_r,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn}else l.isPointLight?(d.map=new t1(i.x),d.map.depthTexture=new yf(i.x,or)):(d.map=new is(i.x,i.y),d.map.depthTexture=new vf(i.x,i.y,or)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_r,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Tn,d.map.depthTexture.magFilter=Tn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a4.setFromMatrixPosition(l.matrixWorld),e.position.copy(a4),o4.copy(e.position),o4.add(n4[t]),e.up.copy(r4[t]),e.lookAt(o4),e.updateMatrixWorld(),n.makeTranslation(-a4.x,-a4.y,-a4.z),i4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(i4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new is(i.x,i.y,{format:xr,type:cr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c4(e,t){let n=new function(){let t=!1,n=new ns,r=null,i=new ns(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=eo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ns().fromArray(te),P=new ns().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),oe(e.CULL_FACE),I(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function I(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:I,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?I(0):I(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sa(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ga:vo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=vo.getPrimaries(vo.workingColorSpace),r=o.colorSpace===``?null:vo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(P(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[yn]:e.REPEAT,[bn]:e.CLAMP_TO_EDGE,[xn]:e.MIRRORED_REPEAT},ne={[Sn]:e.NEAREST,[Cn]:e.NEAREST_MIPMAP_NEAREST,[wn]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[En]:e.LINEAR_MIPMAP_NEAREST,[er]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ea(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Cn:Sn),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=vo.getPrimaries(vo.workingColorSpace),r=o.colorSpace===``?null:vo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);P(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=w_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=w_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function I(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&I(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&I(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=F,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function u4(e,t){return{convert:function(n,r=``){let i,a=vo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,p4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mh({vertexShader:d4,fragmentShader:f4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vd(new rh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m4=class extends to{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new p4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new Tg;T.viewport=new ns;let E=new Tg;E.viewport=new ns;let D=[T,E],O=new s_,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vr:_r,a=_.stencil?dr:or);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new is(d.textureWidth,d.textureHeight,{format:gr,type:tr,depthTexture:new vf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new is(f.framebufferWidth,f.framebufferHeight,{format:gr,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=io*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new T_;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tg,o.layers.enable(n),o.viewport=new ns,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},h4=new ss,g4=new mo;g4.set(-1,0,0,0,1,0,0,0,1);function _4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function v4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b4=null,x4=class{constructor(e={}){let{canvas:t=function(){let e=Sa(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Cr,Sr,br]),g=new Set([tr,or,ir,dr,lr,ur]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ma;let j=0,ee=0,M=null,N=-1,te=null,ne=new ns,re=new ns,P=null,ie=new X(0),ae=0,oe=t.width,F=t.height,se=1,ce=null,I=null,le=new ns(0,0,oe,F),ue=new ns(0,0,oe,F),de=!1,fe=new sf,pe=new lf,me=!1,he=!1,ge=new ss,_e=new Y,ve=new ns,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return M===null?se:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,et,tt,nt,rt,it,at,ot,st,ct,V,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}H()}catch(e){throw t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),q(`WebGLRenderer: `+e.message),e}function H(){Ce=new r0(L),Ce.init(),ft=new u4(L,Ce),we=new v1(L,Ce,e,ft),R=new c4(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new o0(L),z=new g2,B=new l4(L,Ce,R,z,we,ft,Te),Ee=new n0(T),et=new E_(L),pt=new g1(L,et),tt=new i0(L,et,Te,pt),nt=new c0(L,tt,et,pt,Te),lt=new s0(L,we,B),st=new y1(z),rt=new h2(T,Ee,Ce,we,pt,st),it=new _4(T,z),at=new b2,ot=new E2(Ce),V=new h1(T,Ee,R,nt,p,s),ct=new s4(T,nt,we),mt=new v4(L,Te,we,R),ut=new _1(L,Ce,Te),dt=new a0(L,Ce,Te),Te.programs=rt.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=at,T.shadowMap=ct,T.state=R,T.info=Te}m!==1009&&(w=new u0(m,t.width,t.height,o,r,i));let ht=new m4(T,L);function gt(e){e.preventDefault(),wa(`WebGLRenderer: Context Lost.`),E=!0}function _t(){wa(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;H(),Te.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function vt(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&rt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function bt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){ht.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(ne.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(re.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){I=e},this.getClearColor=function(e){return e.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=V.getClearColor(),r=V.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),w!==null&&w.dispose(),V.dispose(),at.dispose(),ot.dispose(),B.dispose(),z.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),pt.dispose(),mt.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,St),ht.removeEventListener(`sessionend`,Ct),wt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:vo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==te)){let t=e===te&&r.id===N;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(b4===null&&(b4=new bd(y4,16,16,xr,cr),b4.name=`DFG_LUT`,b4.minFilter=Tn,b4.magFilter=Tn,b4.wrapS=bn,b4.wrapT=bn,b4.generateMipmaps=!1,b4.needsUpdate=!0),b4)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}_y.upload(L,on(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_y.upload(L,on(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=et.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=st.init(this.clippingPlanes,he))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(){wt.stop()}function Ct(){wt.start()}let wt=new T_;function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&st.setGlobalState(T.clippingPlanes,n),r&&R.viewport(ne.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new is(1,1,{generateMipmaps:!0,type:e?cr:tr,minFilter:er,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&V.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&st.setGlobalState(T.clippingPlanes,r),tn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sn(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_y.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function U(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}wt.setAnimationLoop(function(e){xt&&xt(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){xt=e,ht.setAnimationLoop(e),e===null?wt.stop():wt.start()},ht.addEventListener(`sessionstart`,St),ht.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,xa,t.reversedDepth),he=this.localClippingEnabled,me=st.init(this.clippingPlanes,he),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,I),(be=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&V.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),me===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);be&&V.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),be&&V.render(e),Et(b,e,t)}M!==null&&ee===0&&(B.updateMultisampleRenderTarget(M),B.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest,R.viewport(ne),R.scissor(re),R.setScissorTest(P),N=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),P=e.scissorTest}else ne.copy(le).multiplyScalar(se).round(),re.copy(ue).multiplyScalar(se).round(),P=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ne),R.scissor(re),R.setScissorTest(P),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=U(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=U(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,R.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vo._getDrawingBufferColorSpace(e),t.unpackColorSpace=vo._getUnpackColorSpace()}},S4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},C4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},w4=new t_(-1,1,1,-1,0,1),T4=new class extends hu{constructor(){super(),this.setAttribute(`position`,new tu([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new tu([0,2,0,0,2,0],2))}},E4=class{constructor(e){this._mesh=new vd(T4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,w4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},e3=class extends C4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mh?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dh.clone(e.uniforms),this.material=new mh({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new E4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},t3=class extends C4{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},n3=class extends C4{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},r3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new J);this._width=n.width,this._height=n.height,t=new is(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cr}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e3(S4),this.copyPass.material.blending=0,this.timer=new c_}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}t3!==void 0&&(r instanceof t3?n=!0:r instanceof n3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},i3=class extends C4{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},a3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},o3=class e extends C4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new J(256,256):new J(e.x,e.y),this.clearColor=new X(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new is(i,a,{type:cr,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new is(i,a,{type:cr,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new is(i,a,{type:cr,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=a3;this.highPassUniforms=dh.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mh({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new J(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dh.clone(S4.uniforms),this.blendMaterial=new mh({uniforms:this.copyUniforms,vertexShader:S4.vertexShader,fragmentShader:S4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new X,this._oldClearAlpha=1,this._basic=new ed,this._fsQuad=new E4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new J(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new mh({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new J(.5,.5)},direction:{value:new J(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new mh({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};o3.BlurDirectionX=new J(1,0),o3.BlurDirectionY=new J(0,1);var s3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},c3=class extends C4{constructor(){super(),this.isOutputPass=!0,this.uniforms=dh.clone(s3.uniforms),this.material=new hh({name:s3.name,uniforms:this.uniforms,vertexShader:s3.vertexShader,fragmentShader:s3.fragmentShader}),this._fsQuad=new E4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vo.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Q={gun:7108244,dark:3553877,steel:0xaab4cf,brass:0xc98a3a,amber:0xffa62e,bone:0xe6d9b8,chitin:5322335,chitin2:8014435,flesh:0xb0506a,bile:0xa8f03c,ivory:0xe9e4d6,gold:0xe0b354,aeth:5556479,deep:3099270,white:0xffffff,leather:7162426,skin:0xd9a27c,red:0xff4a3a},l3=class{parts=[];cur;look;constructor(e){this.look=e,this.cur=this.part(`body`)}part(e,t=0,n=0,r=0){let i={anim:e,pivot:[t,n,r],g:[]};return this.parts.push(i),this.cur=i,i}add(e,t,n,r,i,a={}){let o=e.index?e.toNonIndexed():e.clone();o.deleteAttribute(`uv`);let s=a.o?Math.max(.01,this.look.spikes):1;o.applyMatrix4(new ss().compose(new Y(t,n,r),new uo().setFromEuler(new _s(a.rx??0,a.ry??0,a.rz??0)),new Y(s,s,s)));let c=o.attributes.position.count,l=new X(i),u=new Float32Array(c*3),d=new Float32Array(c*2);for(let e=0;e<c;e++)u[e*3]=l.r,u[e*3+1]=l.g,u[e*3+2]=l.b,d[e*2]=a.t??0,d[e*2+1]=a.g??0;return o.setAttribute(`color`,new Tl(u,3)),o.setAttribute(`aFx`,new Tl(d,2)),o.setAttribute(`aOut`,function(e){let t=e.attributes.position,n=e.attributes.normal,r=new Map,i=e=>`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`,a=new Y;for(let e=0;e<t.count;e++){let t=i(e),o=r.get(t);o||r.set(t,o=new Y),o.add(a.fromBufferAttribute(n,e))}let o=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)a.copy(r.get(i(e))).normalize(),o[e*3]=a.x,o[e*3+1]=a.y,o[e*3+2]=a.z;return new Tl(o,3)}(o)),o.setAttribute(`aEdge`,function(e){let t=e.attributes.position,n=t.count/3,r=e=>`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`,i=new Y,a=new Y,o=new Y,s=[],c=new Map,l=[];for(let e=0;e<n;e++){i.fromBufferAttribute(t,e*3),a.fromBufferAttribute(t,e*3+1).sub(i),o.fromBufferAttribute(t,e*3+2).sub(i),s.push(a.clone().cross(o).normalize());for(let t=0;t<3;t++){let n=r(e*3+(t+1)%3),i=r(e*3+(t+2)%3),a=n<i?n+`|`+i:i+`|`+n;l.push(a);let o=c.get(a);o||c.set(a,o=[]),o.push(e)}}let u=new Float32Array(t.count*3);for(let e=0;e<n;e++)for(let n=0;n<3;n++){let r=c.get(l[e*3+n]).every(t=>t===e||s[t].dot(s[e])<.66);i.fromBufferAttribute(t,e*3+(n+1)%3),a.fromBufferAttribute(t,e*3+(n+2)%3).sub(i),o.fromBufferAttribute(t,e*3+n).sub(i);let d=a.lengthSq()>1e-9?o.cross(a).length()/a.length():1;for(let t=0;t<3;t++)u[(e*3+t)*3+n]=r?t===n?d:0:9}return new Tl(u,3)}(o)),this.cur.g.push(o),a.mir&&this.add(e,-t,n,r,i,{...a,mir:!1,ry:-(a.ry??0),rz:-(a.rz??0)}),this}box(e,t,n,r,i,a,o,s){return this.add(new xf(e,t,n),r,i,a,o,s)}cyl(e,t,n,r,i,a,o,s,c=8){return this.add(new Cf(e,t,n,c),r,i,a,o,s)}cone(e,t,n,r,i,a,o,s=6){return this.add(new wf(e,t,s),n,r,i,a,o)}ball(e,t,n,r,i,a,o=1,s=1){let c=new th(e,1);return c.scale(1,o,s),this.add(c,t,n,r,i,a)}gem(e,t,n,r,i,a,o=1.6){let s=new nh(e);return s.scale(1,o,1),this.add(s,t,n,r,i,a)}ring(e,t,n,r,i,a,o,s=14){return this.add(new oh(e,t,5,s),n,r,i,a,o)}tap(e,t,n,r,i,a,o,s,c,l){let u=new xf(1,i,1),d=u.attributes.position;for(let i=0;i<d.count;i++){let a=d.getY(i)>0;d.setX(i,d.getX(i)*(a?n:e)),d.setZ(i,d.getZ(i)*(a?r:t))}let f=u.toNonIndexed();return f.computeVertexNormals(),this.add(f,a,o,s,c,l)}plate(e,t,n,r,i,a,o={},s=1){let c=new Em(new Sp(e.map(([e,t])=>new J(e*s,t))),{depth:t,bevelEnabled:!1});return c.translate(0,0,-t/2).rotateX(Math.PI/2),this.add(c,n*s,r,i,a,{...o,mir:!1,ry:(o.ry??0)*s,rz:(o.rz??0)*s}),o.mir?this.plate(e,t,n,r,i,a,{...o,mir:!1},-1):this}limb(e,t,n,r,i,a,o,s,c,l=5,u={}){let d=new Y(r-e,i-t,a-n),f=d.length(),p=new _s().setFromQuaternion(new uo().setFromUnitVectors(new Y(0,1,0),d.normalize())),m=s<.01?Math.max(.2,this.look.spikes):1;return this.add(new Cf(s,o,f*m,l),e+d.x*f*m/2,t+d.y*f*m/2,n+d.z*f*m/2,c,{...u,rx:p.x,ry:p.y,rz:p.z})}shell(e,t,n,r,i,a=.8,o=1,s){return this.add(new ah(e,9,4,0,Math.PI*2,0,Math.PI/2).scale(1,a,o),t,n,r,i,s)}done(){let e=1/0,t=-1/0;for(let n of this.parts)for(let r of n.g){let n=r.attributes.position;for(let r=0;r<n.count;r++){let i=n.getY(r);i<e&&(e=i),i>t&&(t=i)}}return this.parts.filter(e=>e.g.length).map(n=>{let r=0;for(let e of n.g)r+=e.attributes.position.count;let i=new hu;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`aFx`,2],[`aOut`,3],[`aEdge`,3]]){let a=new Float32Array(r*t),o=0;for(let t of n.g)a.set(t.attributes[e].array,o),o+=t.attributes[e].array.length;i.setAttribute(e,new Tl(a,t))}let a=this.look,o=new ss().makeScale(a.scale*a.bulk,a.scale*a.height,a.scale*a.bulk);i.applyMatrix4(o);{let n=i.attributes.color,r=i.attributes.position,o=t*a.scale*a.height,s=e*a.scale*a.height;for(let e=0;e<n.count;e++){let t=.68+.42*Math.min(1,(r.getY(e)-s)/Math.max(.01,(o-s)*.75));n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}}if(a.hue||a.tint!==1){let e=i.attributes.color,t=new X,n={h:0,s:0,l:0};for(let r=0;r<e.count;r++)t.fromBufferAttribute(e,r).getHSL(n),t.setHSL((n.h+a.hue/360+1)%1,n.s,Math.min(1,n.l*a.tint)),e.setXYZ(r,t.r,t.g,t.b)}return{anim:n.anim,pivot:[n.pivot[0]*a.scale*a.bulk,n.pivot[1]*a.scale*a.height,n.pivot[2]*a.scale*a.bulk],geo:i}})}},u3=(e,t)=>{let n=t.s??1,r=(t,r,i,a,o,s,c,l,u,d)=>e.tap(t*n,r*n,i*n,a*n,o*n,s*n,c*n,l*n,u,d),i=(t,r,i,a,o,s,c,l,u)=>{for(let d of[1,-1])e.limb(d*t*n,r*n,i*n,d*a*n,o*n,s*n,c*n,l*n,u,6)};r(.24,.17,.2,.15,.1,0,.42,0,Q.dark),r(.25,.18,.25,.18,.05,0,.47,0,Q.brass),r(.07,.03,.07,.03,.06,0,.47,.1,Q.amber,{g:.7}),r(.2,.17,.36,.25,.22,0,.6,0,Q.gun),r(.14,.05,.26,.05,.17,0,.62,.12,Q.steel,{t:1}),r(.03,.03,.03,.03,.13,0,.62,.15,Q.brass),r(.3,.2,.17,.15,.06,0,.74,0,Q.dark);let a=t.heavy?1.25:1;for(let e of[1,-1])r(.18*a,.23*a,.1*a,.15*a,.13*a,e*.255,.72,0,Q.gun,{t:1,rz:-e*.28}),r(.19*a,.24*a,.18*a,.23*a,.03,e*.265,.65,0,Q.steel,{rz:-e*.28});if(t.hood||e.cone(.028*n,.11*n,.25*n,.83*n,0,Q.brass,{o:!0,mir:!0},4),t.hood){r(.2,.2,.05,.04,.27,0,.9,-.01,Q.dark),r(.13,.05,.1,.04,.09,0,.85,.075,1315359);for(let e of[1,-1])r(.035,.02,.035,.02,.025,e*.03,.86,.105,t.visor??Q.amber,{g:1.6});e.plate([[0,0],[.2*n,0],[.27*n,.62*n],[.12*n,.55*n],[0,.66*n]],.03,0,.72*n,-.12*n,Q.dark,{rx:1.75,mir:!0}).plate([[.17*n,.02],[.21*n,.02],[.27*n,.6*n],[.22*n,.56*n]],.045,0,.72*n,-.12*n,Q.dark,{rx:1.75,t:1,mir:!0})}else r(.19,.2,.14,.15,.18,0,.86,0,Q.steel),r(.1,.05,.13,.05,.09,0,.81,.1,Q.gun),r(.15,.03,.15,.03,.035,0,.87,.095,t.visor??Q.amber,{g:1.3}),r(.03,.2,.015,.12,.07,0,.98,-.02,Q.brass,{t:1});t.pack&&(r(.24,.12,.2,.09,.24,0,.64,-.18,t.pack),e.cyl(.035*n,.035*n,.24*n,.09*n,.76*n,-.2*n,Q.dark,{mir:!0}).cyl(.045*n,.045*n,.03,.09*n,.88*n,-.2*n,Q.steel,{mir:!0}),r(.1,.02,.1,.02,.05,0,.63,-.245,Q.amber,{g:.7})),t.coat&&(r(.36,.3,.24,.2,.26,0,.32,-.01,t.coat),r(.09,.02,.07,.02,.24,0,.32,.14,Q.dark,{rx:-.18}),r(.22,.1,.2,.08,.22,0,.64,-.16,t.coat));for(let t of[1,-1])e.part(t>0?`legA`:`legB`,0,.42*n,0),r(.1,.12,.14,.16,.18,t*.09,.33,0,Q.dark),r(.11,.05,.09,.05,.08,t*.1,.24,.07,Q.steel),r(.14,.16,.1,.11,.17,t*.1,.13,0,Q.gun),r(.14,.24,.11,.14,.07,t*.1,.035,.03,Q.dark);e.part(`arm`,0,.68*n,0),t.heavy?i(.27,.66,0,.27,.52,.12,.06,.06,Q.dark):e.limb(.26*n,.66*n,0,.25*n,.5*n,.06*n,.045*n,.045*n,Q.dark,6).limb(.25*n,.5*n,.05*n,.12*n,.53*n,.2*n,.05*n,.045*n,Q.gun,6).limb(-.26*n,.66*n,0,-.22*n,.5*n,.1*n,.045*n,.045*n,Q.dark,6).limb(-.22*n,.5*n,.1*n,(t.coat?-.22:.06)*n,.54*n,(t.coat?.22:.34)*n,.05*n,.045*n,Q.gun,6),t.gun(e)},d3=(e,t,n,r,i)=>{for(let a of[1,-1]){e.box(n,i*.55,r,a*t,i*.55,0,Q.dark).box(n,i*.35,r*.76,a*t,i*.2,0,Q.dark);for(let o=0;o<4;o++)e.cyl(i*.27,i*.27,n+.05,a*t,i*.34,(o-1.5)*r*.22,Q.steel,{rz:Math.PI/2}).cyl(i*.1,i*.1,n+.08,a*t,i*.34,(o-1.5)*r*.22,Q.brass,{rz:Math.PI/2},6);for(let o=0;o<7;o++)e.box(n+.02,.025,.05,a*t,i*.83,(o-3)*r*.145,Q.gun);e.box(n+.05,.035,r*.92,a*t,i+.03,0,Q.gun).box(n+.055,.04,r*.3,a*t,i+.035,r*.18,Q.steel,{t:1})}},f3=(e,t)=>{d3(e,.37,.19,1.08,.26),e.box(.56,.16,.9,0,.24,0,Q.dark).tap(.58,1.02,.5,.7,.16,0,.39,-.02,Q.gun).box(.36,.05,.03,0,.36,.48,Q.steel).box(.07,.06,.04,.2,.33,.49,Q.amber,{g:1.4,mir:!0}).box(.34,.03,.2,0,.485,-.34,Q.dark);for(let t=0;t<3;t++)e.box(.3,.03,.03,0,.5,-.28-t*.06,Q.steel);if(e.cyl(.045,.045,.2,.2,.5,-.5,Q.brass,{rx:.5,mir:!0}),t)for(let t of[-1,1])for(let n of[-1,1])e.limb(t*.34,.3,n*.34,t*.7,.1,n*.66,.07,.055,Q.brass,4).tap(.24,.24,.12,.12,.08,t*.72,.04,n*.68,Q.steel);e.part(`gun`,0,.5,0),e.cyl(.24,.26,.06,0,.5,-.04,Q.dark,{},10).tap(.48,.58,.34,.38,.2,0,.62,-.06,Q.steel).tap(.35,.39,.3,.32,.03,0,.735,-.06,Q.gun,{t:1}).cyl(.08,.09,.06,.08,.77,-.12,Q.dark).box(.16,.12,.12,0,.62,-.38,Q.gun).box(.06,.05,.03,-.12,.66,.2,Q.amber,{g:1.3}).limb(-.14,.72,-.24,-.17,1.12,-.3,.01,.006,Q.dark),t?e.box(.3,.26,.24,0,.8,.1,Q.gun).limb(0,.78,-.02,0,1.42,.84,.12,.09,Q.dark,8).limb(0,.96,.21,0,1.1,.41,.14,.135,Q.brass,8).limb(0,1.32,.71,0,1.44,.87,.13,.13,Q.steel,8).limb(0,1.4,.82,0,1.45,.885,.085,.085,Q.red,8,{g:.6}).limb(.12,.74,.3,.09,1.08,.36,.025,.025,Q.steel).limb(-.12,.74,.3,-.09,1.08,.36,.025,.025,Q.steel):e.box(.3,.15,.12,0,.61,.24,Q.gun).cyl(.04,.05,.62,.085,.61,.56,Q.dark,{rx:Math.PI/2,mir:!0}).cyl(.065,.065,.1,.085,.61,.86,Q.steel,{rx:Math.PI/2,mir:!0}).cyl(.06,.06,.05,.085,.61,.42,Q.brass,{rx:Math.PI/2,mir:!0})},p3=(e,t,n,r)=>{let i=r?1.15:1,a=e=>e.map(([e,n])=>[e*t*i,n*t]);e.tap(.3*t,.24*t,.1*t,.08*t,.62*t,0,0,.42*t,n,{rx:Math.PI/2}).tap(.22*t,.18*t,.3*t,.24*t,.66*t,0,0,-.22*t,n,{rx:Math.PI/2}).tap(.17*t,.4*t,.09*t,.2*t,.13*t,0,.16*t,.22*t,Q.amber,{g:.9}).box(.19*t,.03*t,.04*t,0,.17*t,.22*t,Q.dark).tap(.14*t,.6*t,.05*t,.4*t,.09*t,0,.15*t,-.25*t,Q.steel).plate(a([[.12,.2],[.9,-.32],[.98,-.62],[.72,-.56],[.12,-.42]]),.06*t,0,0,0,n,{mir:!0,rz:r?0:.08}).plate(a([[.6,-.1],[.92,-.32],[1,-.64],[.76,-.55]]),.045*t,0,.045*t,0,Q.steel,{t:1,mir:!0,rz:r?0:.08}).plate(a([[.14,.12],[.3,.02],[.3,-.36],[.14,-.36]]),.05*t,0,.045*t,0,Q.gun,{mir:!0}).cyl(.02*t,.03*t,.4*t,.4*t,-.05*t,.08*t,Q.dark,{rx:Math.PI/2,mir:!0}).cyl(.04*t,.04*t,.34*t,.6*t*i,-.08*t,-.24*t,Q.brass,{rx:Math.PI/2,mir:!0}).cone(.04*t,.1*t,.6*t*i,-.08*t,-.02*t,Q.red,{rx:Math.PI/2,mir:!0}).cyl(.1*t,.12*t,.24*t,.13*t,0,-.58*t,Q.steel,{rx:Math.PI/2,mir:!0}).cyl(.085*t,.085*t,.05*t,.13*t,0,-.7*t,Q.amber,{rx:Math.PI/2,g:1.5,mir:!0});for(let r of[1,-1])e.tap(.04*t,.32*t,.03*t,.14*t,.32*t,r*.2*t,.22*t,-.5*t,n,{rz:-r*.3}).tap(.05*t,.17*t,.045*t,.13*t,.09*t,r*.25*t,.37*t,-.5*t,Q.steel,{rz:-r*.3,t:1})},m3=(e,t,n,r=.2)=>{e.box(t,r,n,0,r/2,0,Q.dark).box(t-.3,.12,n-.3,0,r+.04,0,Q.gun);for(let i of[-1,1])for(let a of[-1,1])e.box(.26,r+.25,.26,i*(t/2-.13),(r+.25)/2,a*(n/2-.13),Q.steel).box(.12,.1,.12,i*(t/2-.13),r+.3,a*(n/2-.13),Q.amber,{g:.7})},h3=(e,t,n,r,i,a,o=0)=>{e.box(i,a,i,t,r+a/2,n,Q.gun).box(i*1.12,a*.1,i*1.12,t,r+a*.7,n,Q.steel,{t:o}).cone(i*.75,a*.65,t,r+a*1.32,n,Q.dark,{ry:Math.PI/4},4).box(i*.3,a*.4,i*1.04,t,r+a*.42,n,Q.amber,{g:.8}).box(.04,.3,.04,t,r+a*1.72,n,Q.brass,{o:!0}).box(.16,.04,.04,t,r+a*1.76,n,Q.brass,{o:!0})},g3=(e,t,n,r,i)=>e.cyl(.14,.19,i,t,r+i/2,n,Q.dark).cyl(.17,.17,.1,t,r+i,n,Q.brass).cyl(.1,.1,.05,t,r+i+.05,n,Q.red,{g:1}),_3=(e,t,n,r,i,a=Q.chitin)=>{for(let o=0;o<2;o++){e.part(o?`legB`:`legA`,0,r,0);for(let s=0;s<t;s++)for(let c of[-1,1])if((s+ +(c>0))%2===o){let o=(s-(t-1)/2)*n*1.1,l=.028+i*.05,u=c*(n+i*.32),d=r+i*.42,f=o*1.35;e.limb(c*n*.7,r,o,u,d,f,l*1.2,l,a,6).ball(l*1.25,u,d,f,Q.chitin2).limb(u,d,f,c*(n+i*.62),0,o*1.8,l,.006,Q.bone,5)}}},v3=(e,t,n,r={})=>{e.ball(.23*t,0,.34*t,-.16*t,r.belly??Q.flesh,r.belly?{g:.35}:{},.75,1.25).ball(.17*t,0,.34*t,.12*t,Q.flesh,{},.8,1);for(let r=0;r<4;r++)e.shell((.17+Math.min(r,2)*.045)*t,0,(.36+Math.min(r,2)*.025)*t,(-.4+r*.16)*t,r===2?Q.chitin2:n,.85,.75,{t:+(r===2)});e.ball(.13*t,0,.37*t,.3*t,Q.chitin2,{},.8,1).shell(.15*t,0,.39*t,.27*t,n,.9,1.1);for(let n=0;n<(r.spines??4);n++)e.limb(0,.54*t,(.02-n*.14)*t,0,(.78-n*.05)*t,(-.12-n*.17)*t,.04*t,.003,Q.bone);for(let n of[1,-1])e.box(.05*t,.045*t,.04,n*.07*t,.41*t,.41*t,r.eyes??Q.bile,{g:1.5}).limb(n*.08*t,.48*t,.24*t,n*.17*t,.66*t,.1*t,.028*t,.003,Q.bone);e.part(`arm`,0,.36*t,.3*t);for(let n=0;n<(r.jaw??1);n++)for(let r of[1,-1])e.limb(r*(.07+n*.03)*t,(.3+n*.05)*t,.36*t,r*(.17+n*.05)*t,(.27+n*.05)*t,.5*t,.035*t,.03*t,Q.chitin2).limb(r*(.17+n*.05)*t,(.27+n*.05)*t,.49*t,r*.04*t,(.24+n*.06)*t,.66*t,.032*t,.003,Q.bone)},y3=(e,t,n,r)=>{for(let i of[-1,1]){e.part(i<0?`wingL`:`wingR`,i*.12*t,n,0);let a=e=>e.map(([e,n])=>[e*t,n*t]);e.plate(a([[.08,.14],[.62,.3],[1.22,.08],[1.05,-.12],[.86,-.12],[.7,-.34],[.52,-.26],[.34,-.42],[.08,-.16]]),.022,0,n,0,r,{g:.12},i).plate(a([[.62,.3],[1.22,.08],[1.05,-.12],[.86,-.12],[.74,.08]]),.03,0,n,0,r,{t:1},i);let o=(r,a,o,s,c=.022)=>e.limb(i*r*t,n+.015,a*t,i*o*t,n+.015,s*t,c,c*.6,Q.bone,4);o(.08,.14,.62,.3,.035),o(.62,.3,1.22,.08,.03),o(.2,.12,.86,-.12),o(.16,.05,.52,-.26),e.limb(i*.62*t,n,.3*t,i*.7*t,n+.02,.5*t,.03,.003,Q.bone,4)}},b3=(e,t,n,r,i=Q.chitin)=>{e.add(new ah(.5,12,6,0,Math.PI*2,0,Math.PI/2).scale(t,r*2,n),0,0,0,i);for(let r=0;r<9;r++){let i=r/9*Math.PI*2;e.ball(.24,Math.cos(i)*t*.47,.08,Math.sin(i)*n*.47,Q.chitin2,{},.7).cone(.09,.55,Math.cos(i)*t*.44,.35,Math.sin(i)*n*.44,Q.bone,{rz:-Math.cos(i)*.5,rx:Math.sin(i)*.5,o:!0},5)}},x3=(e,t,n,r,i,a=Q.bile)=>e.ball(i,t,n,r,a,{g:.8}).ring(i*.95,i*.22,t,n-i*.2,r,Q.flesh,{rx:Math.PI/2}),S3=(e,t,n,r,i,a)=>e.cone(i*.13,i,t,r+i*.45,n,Q.bone,{rz:-a,o:!0},6),C3=(e,t)=>{b3(e,3.7,2.8,1.25+t*.3),e.ball(.95,0,.95+t*.25,0,Q.chitin2,{t:0},.9).ring(.62,.16,0,1.45+t*.35,.3,Q.flesh,{rx:1.1}).ball(.5,0,1.4+t*.35,.28,Q.bile,{g:.9},.4).box(.24,.12,1.4,1.1,.95,0,Q.chitin,{t:1,rz:-.6,mir:!0});for(let n=0;n<4+t*3;n++){let r=n/(4+t*3)*Math.PI*2+.5;S3(e,Math.cos(r)*.95,Math.sin(r)*.8,.9+t*.2,.9+t*.35,Math.cos(r)*.6)}if(t)for(let n of[-1,1])x3(e,n*1.3,.7,.7,.22+t*.05);t>1&&(e.part(`tail`,0,1.8,0),e.cone(.22,2,0,2.7,-.2,Q.bone,{o:!0}).ring(.7,.08,0,2.3,-.1,Q.bile,{g:.9,rx:Math.PI/2}))},w3=(e,t,n={})=>{let r=n.robe??Q.deep;e.cone(.19*t,.6*t,0,.34*t,0,r,{},6);for(let i=0;i<6;i++){let a=i*1.047+.52,o=Math.cos(a),s=Math.sin(a);e.limb(o*.1*t,.56*t,s*.1*t,o*.27*t,.05*t,s*.27*t,.05*t,.075*t,i%2?r:n.veil?Q.gun:Q.ivory,4).box(.05*t,.03*t,.05*t,o*.265*t,.06*t,s*.265*t,Q.gold,{ry:-a})}if(e.ring(.11*t,.022*t,0,.55*t,0,Q.gold,{rx:Math.PI/2},8).tap(.17*t,.13*t,.32*t,.2*t,.24*t,0,.69*t,0,n.veil?Q.gun:Q.ivory).gem(.055*t,0,.71*t,.11*t,Q.aeth,{g:1.7},1.4).box(.12*t,.02*t,.03,.07*t,.77*t,.1*t,Q.gold,{rz:.5,mir:!0}).plate([[.1*t,.09*t],[.3*t,.06*t],[.42*t,-.12*t],[.12*t,-.1*t]],.055*t,0,.8*t,0,Q.gold,{t:1,rz:.3,mir:!0}).gem(.09*t,0,.99*t,.01,n.veil?Q.gun:Q.ivory,{},1.6).box(.09*t,.026*t,.03,0,+t,.08*t,n.veil?Q.bile:Q.aeth,{g:1.8}),n.veil&&e.tap(.25*t,.22*t,.05*t,.05*t,.34*t,0,1.03*t,-.045*t,Q.dark).plate([[0,0],[.17*t,0],[.28*t,.6*t],[.1*t,.5*t],[0,.7*t]],.025,0,.86*t,-.1*t,Q.dark,{rx:1.8,mir:!0}),n.mantle&&e.plate([[0,0],[.2*t,.02],[.34*t,.5*t],[.16*t,.42*t],[0,.6*t]],.025,0,.82*t,-.11*t,Q.deep,{rx:1.8,mir:!0}).plate([[.17*t,.02],[.21*t,.02],[.35*t,.5*t],[.28*t,.48*t]],.035,0,.82*t,-.11*t,Q.gold,{rx:1.8,mir:!0}),n.arms)for(let n of[1,-1])e.limb(n*.2*t,.76*t,0,n*.3*t,.6*t,.04*t,.045*t,.035*t,r).limb(n*.3*t,.6*t,.03*t,n*.29*t,.6*t,.22*t,.045*t,.03*t,Q.ivory);for(let r=0;r<(n.crest??1);r++)for(let n of r?[1,-1]:[1])e.limb(n*r*.05*t,1.08*t,-.02*t,n*r*.12*t,(1.4-r*.07)*t,-.12*t,.028*t,.003,Q.gold,4)},T3=(e,t,n)=>{e.cyl(.5,.56,.22,0,.11,0,Q.ivory,{},8),e.cur.g.at(-1).scale(t*.92,1,n*.92),e.cyl(.42,.46,.14,0,.28,0,Q.deep,{},8),e.cur.g.at(-1).scale(t*.92,1,n*.92);for(let r of[-1,1])for(let i of[-1,1])e.gem(.13,r*t*.36,.46,i*n*.36,Q.gold,{t:1},2)},E3=(e,t,n,r,i,a,o=Q.ivory)=>e.cyl(i*.55,i,a,t,r+a/2,n,o,{},4).cone(i*.56,i*1.3,t,r+a+i*.65,n,Q.gold,{},4).box(i*.3,a*.6,i*1.6,t,r+a*.5,n,Q.aeth,{g:.9}),e6=(e,t,n,r=1)=>{e.part(`float`,0,t,0),e.gem(n,0,t,0,Q.aeth,{g:1.1},1.7),e.part(`spin`,0,t,0);for(let i=0;i<r;i++)e.ring(n*(1.7+i*.6),n*.13,0,t,0,Q.gold,{rx:Math.PI/2+(i?.5:.2)})},t6=(e,t,n,r,i)=>{let a=2863344;e.gem(.1*i,t,n+.1*i,r,a,{g:.5},2.2).gem(.075*i,t+.12*i,n+.05*i,r+.02,a,{g:.4,rz:-.45},2).gem(.075*i,t-.12*i,n+.05*i,r,a,{g:.4,rz:.45},2).gem(.055*i,t+.02,n+.03*i,r+.1*i,0x9beaff,{g:.6,rx:.5},1.8)},n6={servitor:e=>{e.tap(.34,.3,.46,.38,.3,0,.44,0,Q.brass).box(.48,.05,.4,0,.6,0,Q.dark).tap(.4,.34,.26,.22,.12,0,.68,0,Q.steel,{t:1}).box(.26,.1,.05,0,.5,.2,Q.dark).box(.2,.05,.03,0,.5,.23,Q.amber,{g:1.2}).cyl(.13,.13,.32,0,.5,-.24,Q.gun,{rz:Math.PI/2}).cyl(.14,.14,.05,.1,.5,-.24,Q.steel,{rz:Math.PI/2,mir:!0}).cyl(.035,.045,.3,.15,.78,-.16,Q.dark).cyl(.055,.045,.05,.15,.93,-.16,Q.brass).ball(.1,.27,.58,0,Q.steel,{mir:!0},.9);for(let t of[1,-1])e.part(t>0?`legA`:`legB`,0,.32,0),e.limb(t*.13,.34,0,t*.16,.18,.05,.05,.05,Q.steel).tap(.17,.26,.11,.14,.14,t*.16,.08,.03,Q.dark).box(.18,.04,.28,t*.16,.02,.04,Q.gun);e.part(`arm`,0,.55,0);for(let t of[1,-1])e.limb(t*.28,.56,.02,t*.3,.42,.16,.04,.04,Q.dark).limb(t*.3,.42,.14,t*.24,.42,.34,.06,.05,Q.steel);e.cone(.05,.16,-.24,.42,.42,Q.amber,{rx:Math.PI/2,g:.8}).box(.03,.05,.14,.2,.42,.42,Q.brass,{ry:.3}).box(.03,.05,.14,.28,.42,.42,Q.brass,{ry:-.3})},warden:e=>u3(e,{pack:Q.brass,gun:e=>e.box(.07,.1,.34,.1,.55,.2,Q.dark).box(.05,.05,.3,.1,.57,.48,Q.steel).box(.06,.13,.07,.1,.47,.24,Q.brass).box(.04,.05,.16,.1,.63,.16,Q.gun).box(.065,.065,.05,.1,.57,.62,Q.amber,{g:1}).tap(.03,.02,.005,.02,.18,.1,.5,.7,Q.steel,{rx:Math.PI/2})}),cinderguard:e=>{u3(e,{s:1.12,heavy:!0,visor:Q.red,gun:e=>{for(let t of[1,-1])e.tap(.13,.13,.1,.1,.2,t*.27,.5,.2,Q.gun,{rx:Math.PI/2}).cyl(.06,.045,.2,t*.27,.5,.38,Q.dark,{rx:Math.PI/2}).ring(.065,.018,t*.27,.5,.46,Q.brass).ball(.045,t*.27,.5,.5,Q.red,{g:1.5})}}),e.cur=e.parts[0],e.cyl(.1,.1,.4,.12,.72,-.26,Q.red,{mir:!0}).ball(.1,.12,.92,-.26,Q.brass,{mir:!0},.6).cyl(.105,.105,.04,.12,.66,-.26,Q.dark,{mir:!0}).box(.1,.05,.05,0,.82,-.28,Q.steel)},chirurgeon:e=>{u3(e,{visor:Q.bile,coat:Q.ivory,gun:e=>e.tap(.2,.05,.32,.05,.46,-.24,.5,.24,Q.ivory).box(.34,.05,.07,-.24,.74,.24,Q.steel,{t:1}).box(.06,.26,.03,-.24,.52,.275,Q.red,{g:.8}).box(.2,.06,.03,-.24,.56,.275,Q.red,{g:.8}).limb(.26,.16,.18,.26,1.02,.18,.02,.02,Q.brass).ring(.07,.016,.26,1.08,.18,Q.brass).ball(.045,.26,1.08,.18,Q.bile,{g:1.5})})},duskblade:e=>u3(e,{s:.98,hood:!0,visor:Q.red,gun:e=>e.box(.055,.09,.36,.1,.57,.16,Q.dark).cyl(.022,.028,.72,.1,.59,.66,Q.steel,{rx:Math.PI/2}).box(.06,.06,.1,.1,.59,1.02,Q.dark).cyl(.04,.03,.2,.1,.67,.2,Q.brass,{rx:Math.PI/2}).ball(.03,.1,.67,.31,Q.red,{g:1.5}).box(.05,.1,.14,.1,.52,-.06,Q.leather)}),outrider:e=>{e.tap(.26,.26,.1,.1,.56,0,.34,.4,Q.gun,{rx:Math.PI/2}).box(.2,.16,.6,0,.32,-.12,Q.dark).plate([[.06,.62],[.2,.2],[.24,-.05],[.08,.05]],.07,0,.42,0,Q.steel,{t:1,mir:!0}).tap(.18,.2,.1,.08,.14,0,.5,.24,Q.gun,{t:1}).box(.12,.05,.05,0,.38,.63,Q.amber,{g:1.6}).box(.36,.03,.03,0,.58,.16,Q.steel).box(.05,.05,.08,.18,.58,.13,Q.dark,{mir:!0});for(let t of[.36,-.42])e.cyl(.12,.16,.1,0,.2,t,Q.steel).cyl(.09,.12,.05,0,.13,t,Q.aeth,{g:1.1});e.limb(.17,.3,.05,.17,.32,-.62,.06,.075,Q.brass).limb(-.17,.3,.05,-.17,.32,-.62,.06,.075,Q.brass).cyl(.05,.05,.03,.17,.32,-.64,Q.red,{rx:Math.PI/2,g:1.2,mir:!0}).plate([[.04,-.3],[.05,-.62],[.3,-.74],[.28,-.62]],.04,0,.44,0,Q.steel,{t:1,mir:!0}).tap(.2,.16,.28,.18,.26,0,.62,-.12,Q.gun,{rx:.35}).ball(.08,.17,.72,-.04,Q.steel,{t:1,mir:!0}).limb(.18,.7,-.02,.17,.59,.14,.035,.03,Q.dark).limb(-.18,.7,-.02,-.17,.59,.14,.035,.03,Q.dark).limb(.1,.5,-.16,.17,.34,.06,.05,.045,Q.dark).limb(-.1,.5,-.16,-.17,.34,.06,.05,.045,Q.dark).tap(.16,.17,.12,.13,.15,0,.86,0,Q.steel).box(.12,.04,.03,0,.86,.085,Q.amber,{g:1.3}),e.part(`gun`,0,.4,.2),e.cyl(.03,.04,.42,.2,.34,.44,Q.dark,{rx:Math.PI/2,mir:!0}).box(.08,.09,.18,.2,.34,.22,Q.brass,{mir:!0})},bulwark:e=>f3(e,!1),bulwark_siege:e=>f3(e,!0),pallbearer:e=>{e.tap(.32,.28,.52,.42,.32,0,.9,0,Q.gun).tap(.52,.42,.24,.22,.16,0,1.14,-.02,Q.steel,{t:1}).box(.26,.2,.06,0,.94,.2,Q.dark).box(.05,.17,.03,0,.94,.24,Q.amber,{g:1.3}).box(.17,.045,.03,0,.97,.24,Q.amber,{g:1.3}).box(.3,.1,.24,0,.7,0,Q.dark).cyl(.045,.05,.3,.1,1.24,-.2,Q.dark,{mir:!0}).cyl(.06,.05,.05,.1,1.4,-.2,Q.brass,{mir:!0}).limb(.2,1.04,-.02,.4,1.06,-.04,.07,.07,Q.dark).limb(-.2,1.04,-.02,-.4,1.06,-.04,.07,.07,Q.dark);for(let t of[1,-1]){e.box(.28,.27,.36,t*.46,1.12,-.04,Q.steel).tap(.32,.4,.2,.3,.08,t*.46,1.29,-.04,Q.gun,{t:1}).box(.24,.23,.02,t*.46,1.12,.145,Q.dark);for(let n of[-1,1])for(let r of[-1,1])e.cyl(.04,.04,.03,t*.46+n*.058,1.12+r*.055,.16,Q.red,{rx:Math.PI/2,g:.9},6);e.part(t>0?`legA`:`legB`,0,.72,0),e.ball(.1,t*.2,.72,0,Q.steel).limb(t*.22,.72,0,t*.27,.46,-.16,.085,.065,Q.gun).box(.13,.13,.14,t*.27,.45,-.16,Q.brass).limb(t*.27,.44,-.15,t*.27,.12,.04,.06,.08,Q.steel).limb(t*.27,.36,-.2,t*.27,.12,-.06,.022,.022,Q.brass).tap(.2,.24,.12,.12,.1,t*.27,.07,.04,Q.dark).box(.07,.06,.2,t*.33,.03,.2,Q.gun,{ry:t*.25}).box(.07,.06,.2,t*.21,.03,.2,Q.gun,{ry:-t*.25})}e.part(`gun`,0,.85,0),e.box(.11,.13,.26,.34,.8,.12,Q.gun,{mir:!0}).cyl(.045,.045,.34,.34,.8,.4,Q.dark,{rx:Math.PI/2,mir:!0}).cyl(.065,.065,.07,.34,.8,.54,Q.brass,{rx:Math.PI/2,mir:!0})},ferryman:e=>{e.box(.62,.42,1.2,0,0,-.08,Q.gun).tap(.62,1.2,.42,.96,.16,0,.29,-.08,Q.steel).tap(.62,.42,.34,.24,.42,0,0,.72,Q.steel,{rx:Math.PI/2}).box(.4,.09,.05,0,.12,.86,Q.amber,{g:1.3}).box(.16,.05,.9,0,.39,-.1,Q.amber,{t:1});for(let t=0;t<3;t++)e.box(.05,.3,.2,.325,0,.26-t*.32,Q.dark,{mir:!0}).box(.03,.05,.12,.355,.05,.26-t*.32,Q.amber,{g:1,mir:!0});e.box(.5,.36,.05,0,-.02,-.7,Q.dark).box(.42,.04,.03,0,.1,-.73,Q.amber,{g:.9}).box(.3,.05,.16,0,.46,-.42,Q.brass).limb(0,.4,-.52,0,.86,-.6,.035,.012,Q.brass).box(.2,.035,.035,0,.7,-.57,Q.brass);for(let t of[.36,-.52])e.limb(.3,.1,t,.66,.12,t,.07,.06,Q.dark).limb(-.3,.1,t,-.66,.12,t,.07,.06,Q.dark).cyl(.2,.17,.3,.76,.1,t,Q.steel,{mir:!0},10).cyl(.215,.215,.07,.76,.2,t,Q.gun,{t:1,mir:!0},10).cyl(.13,.15,.05,.76,-.08,t,Q.amber,{g:1.6,mir:!0},10);e.box(.07,.07,.86,.26,-.27,-.08,Q.brass,{mir:!0})},gravehawk:e=>p3(e,1,Q.gun,!1),censer:e=>{e.ball(.38,0,0,0,Q.steel,{},.62).cyl(.28,.36,.1,0,.17,0,Q.gun,{},10).ball(.22,0,.18,0,Q.aeth,{g:1.1},.8).cyl(.36,.26,.1,0,-.18,0,Q.dark,{},10).cone(.1,.34,0,-.38,0,Q.brass,{rx:Math.PI}).cyl(.03,.03,.05,0,-.56,0,Q.aeth,{g:1.4});for(let t=0;t<4;t++){let n=t*1.571+.785,r=Math.cos(n),i=Math.sin(n);e.limb(r*.34,.02,i*.34,r*.6,0,i*.6,.035,.05,Q.gun).tap(.16,.16,.1,.1,.12,r*.4,.13,i*.4,Q.steel,{t:1,ry:-n})}e.part(`spin`),e.ring(.64,.05,0,0,0,Q.brass,{rx:Math.PI/2},20).ring(.7,.02,0,0,0,Q.steel,{rx:Math.PI/2},20);for(let t=0;t<8;t++){let n=Math.cos(t*.785),r=Math.sin(t*.785);t%2?e.box(.09,.09,.09,n*.66,0,r*.66,Q.amber,{g:1.1,ry:-t*.785}):e.tap(.12,.12,.05,.05,.2,n*.68,.06,r*.68,Q.gun,{ry:-t*.785})}},thunderhead:e=>{p3(e,1.05,Q.dark,!0),e.part(`gun`,0,0,0);for(let t of[.46,.76]){e.box(.24,.2,.5,t,.14,-.12,Q.brass,{mir:!0}).box(.26,.05,.12,t,.24,-.2,Q.gun,{t:1,mir:!0}).box(.2,.16,.02,t,.14,.14,Q.dark,{mir:!0});for(let n of[-1,1])for(let r of[-1,1])e.cyl(.032,.032,.05,t+n*.05,.14+r*.04,.15,Q.red,{rx:Math.PI/2,g:1,mir:!0},6)}},basilica:e=>{e.tap(.6,2.2,.84,2.3,.3,0,-.1,0,Q.dark).tap(.84,2.3,.6,2,.24,0,.16,0,Q.gun).tap(.7,.4,.2,.16,.6,0,0,1.44,Q.steel,{rx:Math.PI/2}).box(.1,.4,.1,0,.06,1.72,Q.brass).box(.26,.08,.08,0,.14,1.72,Q.brass).box(.1,.1,.06,0,-.04,1.77,Q.amber,{g:1.6}).plate([[.36,.5],[.95,-.3],[1.02,-.85],[.36,-.95]],.12,0,0,0,Q.gun,{mir:!0}).plate([[.55,.12],[.98,-.42],[1.02,-.78],[.62,-.66]],.06,0,.09,0,Q.steel,{t:1,mir:!0}).box(.86,.05,1.5,0,.05,-.1,Q.brass),h3(e,0,-.55,.26,.42,.62,1),h3(e,.34,-.15,.22,.18,.36),h3(e,-.34,-.15,.22,.18,.36),h3(e,.34,-.9,.22,.18,.36),h3(e,-.34,-.9,.22,.18,.36);for(let t of[.18,.5])e.cyl(.15,.12,.26,t,-.02,-1.16,Q.steel,{rx:Math.PI/2,mir:!0}).cyl(.11,.11,.05,t,-.02,-1.29,Q.amber,{rx:Math.PI/2,g:1.5,mir:!0});for(let t=0;t<5;t++)e.box(.03,.13,.12,.42,.12,.7-t*.3,Q.amber,{g:1.1,mir:!0});for(let t=0;t<4;t++)e.limb(.4,-.18,.8-t*.45,.62,-.06,.7-t*.45,.03,.045,Q.brass).limb(-.4,-.18,.8-t*.45,-.62,-.06,.7-t*.45,.03,.045,Q.brass);e.part(`gun`,0,.3,.6),e.tap(.42,.44,.28,.3,.18,0,.38,.55,Q.steel,{t:1}).cyl(.045,.055,.6,.09,.39,.98,Q.dark,{rx:Math.PI/2,mir:!0}).cyl(.07,.07,.1,.09,.39,1.26,Q.brass,{rx:Math.PI/2,mir:!0})},bastion:e=>{m3(e,3.8,2.8,.3),e.box(2.6,.9,1.9,0,.75,0,Q.gun).box(2.7,.14,2,0,1.2,0,Q.steel,{t:1}).box(1.5,.6,1.3,0,1.5,0,Q.dark).box(.8,.5,.1,0,.6,.98,Q.amber,{g:.9}),h3(e,0,-.1,1.7,.6,.8,1),h3(e,1.15,.7,1.2,.34,.6),h3(e,-1.15,.7,1.2,.34,.6),g3(e,1.2,-.75,1.1,.8),g3(e,-1.2,-.75,1.1,.8)},cell:e=>{m3(e,2.8,1.8);for(let t of[-.75,0,.75])e.cyl(.32,.32,1.2,t,.65,0,Q.gun,{rx:Math.PI/2}).cyl(.2,.2,1.24,t,.65,0,Q.amber,{rx:Math.PI/2,g:.7});e.box(2.5,.08,.3,0,.95,0,Q.steel,{t:1})},siphon:e=>{m3(e,3.8,1.8),e.cyl(.6,.75,1,0,.7,0,Q.gun).cyl(.42,.42,1.1,0,.75,0,Q.bile,{g:.6}).ring(.62,.08,0,1.2,0,Q.steel,{rx:Math.PI/2,t:1}).cyl(.12,.12,2.6,0,.5,.5,Q.brass,{rz:Math.PI/2}),g3(e,1.4,0,.2,1.2),g3(e,-1.4,0,.2,1.2)},muster:e=>{m3(e,3.8,2.8),e.box(3,.9,1.8,0,.65,-.2,Q.gun).box(3.1,.12,.7,0,1.14,.35,Q.steel,{t:1,rx:.45}).box(3.1,.12,.7,0,1.14,-.75,Q.steel,{t:1,rx:-.45}).box(.9,.66,.12,0,.5,.74,Q.amber,{g:.9}),h3(e,1.45,.6,.2,.36,1.1),h3(e,-1.45,.6,.2,.36,1.1)},crypt:e=>{m3(e,3.8,2.8),e.cyl(1,1.15,.9,0,.65,0,Q.gun,{},8).ball(.95,0,1.1,0,Q.steel,{},.6).box(.12,.5,2.06,0,1.15,0,Q.gun,{t:1}).box(.5,.5,.1,0,.5,1.06,Q.amber,{g:.9}).box(.5,.7,.5,1.35,.55,.6,Q.brass,{mir:!0}),g3(e,1.4,-.7,.2,1.3)},vault:e=>{m3(e,2.8,1.8),e.box(2,.8,1.1,0,.6,0,Q.gun).box(2.1,.1,1.2,0,1.04,0,Q.steel,{t:1});for(let t=-2;t<=2;t++)e.box(.14,.44,.05,t*.38,.62,.57,Q.amber,{g:.8});h3(e,0,0,1.05,.36,.45)},spike:e=>{m3(e,1.7,1.7),e.cyl(.3,.42,.7,0,.55,0,Q.gun),e.part(`gun`,0,1,0),e.box(.5,.3,.4,0,1.05,0,Q.steel,{t:1}).box(.24,.24,.7,.3,1.18,.05,Q.gun,{rx:-.6,mir:!0}).box(.16,.16,.04,.3,1.38,.35,Q.red,{rx:-.6,g:1,mir:!0})},sentinel:e=>{m3(e,1.7,1.7),e.box(.9,.5,.9,0,.45,0,Q.gun),e.part(`gun`,0,.8,0),e.box(.6,.34,.6,0,.88,0,Q.steel,{t:1}).cyl(.07,.09,.8,.13,.88,.6,Q.dark,{rx:Math.PI/2,mir:!0}).box(.2,.06,.03,0,1,.31,Q.amber,{g:1})},foundry:e=>{m3(e,3.8,2.8),e.box(2.2,1.1,2.1,-.5,.75,0,Q.gun).box(2.3,.12,2.2,-.5,1.32,0,Q.steel,{t:1}).box(1.3,.75,.1,-.5,.6,1.07,Q.red,{g:.7}).box(1,.7,1.7,1.2,.55,0,Q.dark),g3(e,1.05,.5,.8,1.2),g3(e,1.4,0,.8,1.5),g3(e,1.05,-.5,.8,1)},skydock:e=>{m3(e,3.8,2.8),e.cyl(1.15,1.25,.5,-.4,.45,0,Q.gun,{},10).cyl(.95,.95,.06,-.4,.73,0,Q.dark,{},10).ring(.8,.05,-.4,.78,0,Q.amber,{rx:Math.PI/2,g:1}).box(.9,.06,.16,-.4,.78,0,Q.steel,{t:1}),h3(e,1.35,-.5,.2,.5,1.4,1),e.box(.4,.5,.8,1.35,.45,.6,Q.steel)},engine:e=>{m3(e,3.8,2.8),e.box(1.4,1.2,2.2,0,.8,0,Q.gun).cone(1,.9,0,1.85,0,Q.dark,{ry:Math.PI/4},4).cyl(.45,.45,.08,0,1.1,1.12,Q.aeth,{rx:Math.PI/2,g:1},12).ring(.48,.07,0,1.1,1.14,Q.steel,{t:1}),h3(e,1.3,.5,.2,.4,1.2),h3(e,-1.3,.5,.2,.4,1.2);for(let t of[-1,1])e.box(.7,.1,.16,+t,1,-.6,Q.steel,{rz:t*-.7})},sanctorum:e=>{m3(e,2.8,1.8),e.box(1.2,.9,1.1,0,.65,0,Q.dark),h3(e,0,0,1,.55,.9,1),e.part(`spin`,0,2.2,0),e.ring(.55,.05,0,2.1,0,Q.amber,{rx:Math.PI/2,g:1.2})},gnawer:e=>{v3(e,.85,Q.chitin2,{spines:1,belly:Q.flesh,jaw:1}),_3(e,3,.15,.2,.3)},drifter:e=>{e.ball(.6,0,.12,0,Q.chitin2,{},.75,1.15);for(let t=0;t<4;t++)e.shell(.56-t*.05,0,.2+t*.045,.36-t*.3,t%2?Q.chitin:Q.chitin2,.72,.7,{t:+(t===1)});e.ball(.32,0,.06,.52,Q.flesh,{},.9).ball(.16,0,.06,.8,Q.bile,{g:1.2}).ring(.2,.05,0,.06,.76,Q.chitin);for(let t of[1,-1])for(let n=0;n<3;n++)e.ball(.17-n*.02,t*(.52-n*.04),.06,.15-n*.32,Q.flesh,{g:.35}).ring(.16-n*.02,.03,t*(.54-n*.04),.06,.15-n*.32,Q.chitin,{ry:Math.PI/2});e.part(`tail`,0,-.2,0);for(let t=0;t<7;t++){let n=Math.sin(t*.9)*.34,r=Math.cos(t*.9)*.4;e.limb(n,-.2,r,n*1.25,-.55,r*1.2,.06,.035,Q.flesh).limb(n*1.25,-.53,r*1.2,n*1.05,-.88,r*1.1,.035,.004,Q.bone)}},ripper:e=>{v3(e,.86,Q.chitin,{spines:3,jaw:2,eyes:Q.red}),e.cur=e.parts[0];for(let t of[1,-1])e.limb(t*.12,.42,.12,t*.3,.64,.2,.05,.035,Q.chitin2).limb(t*.3,.64,.2,t*.2,.42,.56,.045,.003,Q.bone);_3(e,3,.13,.22,.34)},maulworm:e=>{e.ball(.33,0,.27,.14,Q.chitin2,{},.8).ball(.28,0,.24,-.24,Q.chitin2,{},.8).ball(.19,0,.19,-.55,Q.flesh,{},.8),e.shell(.24,0,.24,-.56,Q.chitin,.75,1).shell(.33,0,.3,-.28,Q.chitin,.8,.95,{t:1}).shell(.39,0,.32,.06,Q.chitin,.85,.85).shell(.3,0,.34,.3,Q.chitin2,.8,.7,{t:1});for(let t of[1,-1]){for(let n=0;n<4;n++)e.limb(t*.24,.44,.16-n*.2,t*.42,.68-n*.05,.08-n*.24,.05,.003,Q.bone);e.box(.05,.05,.04,t*.17,.44,.46,Q.bile,{g:1.4}).box(.03,.03,.04,t*.1,.5,.48,Q.bile,{g:1.4})}e.part(`arm`,0,.3,.35),e.ring(.17,.05,0,.28,.46,Q.flesh).ball(.13,0,.28,.44,Q.bile,{g:1});for(let t=0;t<6;t++){let n=t*1.047;e.limb(Math.cos(n)*.17,.28+Math.sin(n)*.17,.48,Math.cos(n)*.09,.28+Math.sin(n)*.09,.62,.03,.003,Q.bone)}_3(e,3,.26,.18,.28)},burster:e=>{e.ball(.25,0,.38,-.02,Q.bile,{g:.9}).shell(.27,0,.42,-.04,Q.chitin,.75,1,{t:1}).ring(.255,.035,0,.38,-.02,Q.chitin2,{rx:Math.PI/2}).ring(.255,.03,0,.38,-.02,Q.chitin2,{}).ball(.11,0,.3,.26,Q.chitin2).box(.035,.035,.03,.05,.34,.36,Q.red,{g:1.4,mir:!0}).cone(.025,.12,.05,.25,.38,Q.bone,{rx:1.8,mir:!0},4);for(let t=0;t<5;t++){let n=t*1.257;e.ball(.07,Math.cos(n)*.2,.3+t%2*.14,Math.sin(n)*.2,Q.bile,{g:1.3})}_3(e,2,.14,.18,.28)},spitter:e=>{for(let t=0;t<4;t++)e.ball(.2-t*.025,0,.16+(t===0?.04:0),.02-t*.18,Q.chitin2,{},.8).shell(.21-t*.025,0,.18+(t===0?.04:0),.02-t*.18,Q.chitin,.75,.8,{t:+(t===1)});e.limb(0,.22,0,0,.55,.08,.17,.15,Q.chitin2,8).limb(0,.52,.08,0,.86,.04,.15,.09,Q.chitin,8);for(let t=0;t<4;t++)e.box(.18-t*.015,.05,.05,0,.32+t*.12,.19-t*.012,Q.flesh,{g:.15});e.plate([[0,.1],[.2,.02],[.27,-.22],[.1,-.18],[0,-.32]],.05,0,.98,-.02,Q.chitin,{t:1,rx:.75,mir:!0}).tap(.17,.16,.08,.08,.28,0,.9,.18,Q.chitin2,{rx:1.45}).box(.035,.035,.05,.075,.95,.2,Q.bile,{g:1.5,mir:!0}).cone(.02,.1,.04,.82,.3,Q.bone,{rx:2.6,mir:!0},4);for(let t=-2;t<=2;t++)e.limb(t*.08,1.02,-.12,t*.15,1.26-Math.abs(t)*.06,-.3,.03,.003,Q.bone);e.part(`arm`,0,.62,.1);for(let t of[1,-1])e.limb(t*.13,.62,.08,t*.3,.72,.16,.04,.035,Q.chitin2).limb(t*.3,.72,.16,t*.2,.36,.42,.045,.003,Q.bone);e.part(`tail`,0,.15,-.55),e.limb(0,.15,-.55,0,.1,-.78,.09,.05,Q.chitin2).limb(0,.1,-.76,0,.26,-.96,.045,.003,Q.bone)},lurkfang:e=>{e.ball(.36,0,.42,-.1,Q.chitin2,{},.55,1.25);for(let t=0;t<4;t++)e.shell(.27+(t===1||t===2?.1:0),0,.44+(t===1||t===2?.04:0),-.46+t*.24,Q.chitin,.7,.75,{t:+(t===2)});e.ball(.17,0,.42,.44,Q.flesh,{},.85).shell(.19,0,.45,.42,Q.chitin2,.7,1).box(.05,.04,.04,.08,.45,.59,Q.bile,{g:1.5,mir:!0}).box(.03,.03,.04,.13,.41,.56,Q.bile,{g:1.5,mir:!0});for(let t=0;t<5;t++)e.limb(0,.66,.22-t*.17,0,1.02-Math.abs(t-1.5)*.08,.08-t*.2,.055,.003,Q.bone);for(let t of[1,-1])for(let n=0;n<3;n++)e.limb(t*.25,.56,.12-n*.22,t*.4,.84,.02-n*.26,.04,.003,Q.bone);e.part(`arm`,0,.42,.4);for(let t of[1,-1])e.limb(t*.14,.42,.38,t*.36,.52,.6,.06,.05,Q.chitin).limb(t*.36,.52,.6,t*.12,.3,.95,.055,.003,Q.bone);_3(e,3,.32,.36,.62)},shrieker:e=>{e.ball(.18,0,0,0,Q.chitin2,{},.8,1.7);for(let t=0;t<3;t++)e.shell(.19-t*.02,0,.03,.12-t*.18,Q.chitin,.8,.8,{t:+(t===0)});e.ball(.13,0,.03,.38,Q.flesh).shell(.14,0,.05,.36,Q.chitin,.8,1.1).box(.05,.04,.04,.07,.07,.48,Q.bile,{g:1.5,mir:!0});for(let t of[1,-1])e.limb(t*.05,-.02,.46,t*.1,-.08,.64,.025,.003,Q.bone).limb(t*.06,.12,.34,t*.14,.3,.16,.03,.003,Q.bone).limb(t*.1,-.1,.05,t*.16,-.3,-.08,.03,.004,Q.chitin2);e.part(`tail`,0,0,-.3);for(let t=0;t<4;t++)e.ball(.11-t*.02,0,-.01,-.36-t*.14,t%2?Q.chitin:Q.chitin2);e.limb(0,-.01,-.82,0,.12,-1.06,.04,.003,Q.bone),y3(e,1,.07,Q.flesh)},plaguewing:e=>{e.ball(.38,0,0,0,Q.chitin2,{},.7,1.4);for(let t=0;t<4;t++)e.shell(.4-Math.abs(t-1)*.05,0,.04,.32-t*.24,Q.chitin,.72,.62,{t:+(t===1)});for(let t=0;t<3;t++)e.ball(.17-t*.02,0,-.2,.22-t*.24,Q.bile,{g:.9}).ring(.17-t*.02,.03,0,-.17,.22-t*.24,Q.flesh,{rx:Math.PI/2});e.ball(.2,0,-.02,.6,Q.flesh,{},.8).shell(.22,0,.02,.58,Q.chitin,.8,1).box(.05,.04,.04,.1,.02,.76,Q.bile,{g:1.5,mir:!0}).limb(0,-.08,.72,0,-.2,1.08,.06,.003,Q.bone);for(let t of[1,-1])e.limb(t*.12,.12,.56,t*.34,.34,.5,.045,.003,Q.bone).limb(t*.2,-.16,-.1,t*.34,-.46,-.24,.045,.004,Q.chitin2).limb(t*.2,-.16,.2,t*.34,-.42,.14,.045,.004,Q.chitin2);y3(e,1.15,.12,Q.chitin2)},gullet:e=>{e.ball(.5,0,-.04,-.05,Q.flesh,{g:.15},.78,1.3);for(let t=0;t<4;t++)e.shell(.53-Math.abs(t-1.4)*.06,0,.04,.34-t*.3,t%2?Q.chitin2:Q.chitin,.74,.5,{t:+(t===1)});for(let t of[1,-1])for(let n=0;n<3;n++)e.limb(t*.46,0,.26-n*.28,t*.3,-.42,.26-n*.28,.04,.03,Q.chitin).ball(.08,t*.44,-.1,.12-n*.28,Q.bile,{g:.9});e.ring(.3,.075,0,-.02,.62,Q.chitin2,{},14).ball(.25,0,-.02,.58,Q.bile,{g:.7},1,.35);for(let t=0;t<8;t++){let n=t*.785+.39,r=Math.cos(n),i=Math.sin(n);e.limb(r*.3,-.02+i*.3,.64,r*.14,-.02+i*.14,.82,.045,.003,Q.bone)}e.box(.06,.05,.05,.2,.34,.5,Q.bile,{g:1.6,mir:!0}).limb(.16,.36,.34,.3,.66,.16,.045,.003,Q.bone).limb(-.16,.36,.34,-.3,.66,.16,.045,.003,Q.bone),e.part(`tail`,0,0,-.6);for(let t=0;t<4;t++)e.ball(.2-t*.04,0,-.02,-.68-t*.18,t%2?Q.chitin:Q.chitin2);e.limb(0,0,-1.24,0,.18,-1.46,.05,.003,Q.bone),y3(e,1.05,.2,Q.flesh)},broodmother:e=>{e.ball(.26,0,.1,.12,Q.chitin2,{},.8,1.1).shell(.29,0,.13,.1,Q.chitin,.8,1,{t:1});for(let t=0;t<4;t++)e.ball(.31-t*.045,0,-.02-t*.05,-.28-t*.2,Q.flesh,{g:.25},.85).ring(.29-t*.045,.035,0,-.02-t*.05,-.2-t*.2,Q.chitin);e.ball(.15,0,.22,.48,Q.chitin2).shell(.17,0,.25,.46,Q.chitin,.9,1.1).box(.045,.045,.04,.07,.26,.61,Q.bile,{g:1.5,mir:!0});for(let t=-2;t<=2;t++)e.limb(t*.05,.36,.4,t*.14,.7-Math.abs(t)*.06,.24,.035,.003,Q.bone);for(let t of[1,-1])e.limb(t*.05,.14,.58,t*.09,.02,.74,.03,.003,Q.bone).limb(t*.18,0,.18,t*.32,-.12,.34,.035,.03,Q.chitin).limb(t*.32,-.12,.34,t*.26,-.4,.4,.03,.003,Q.bone);for(let t=0;t<4;t++)e.ball(.075,(t-1.5)*.12,-.2,-.86+t%2*.08,Q.bile,{g:1.1});y3(e,1,.2,Q.chitin)},rotcaller:e=>{e.ball(.28,0,.36,-.1,Q.flesh,{},.8,1.3);for(let t=0;t<3;t++)e.shell(.3-t*.02,0,.4,.1-t*.2,Q.chitin,.75,.75,{t:+(t===0)});e.ball(.15,0,.46,.34,Q.chitin2).shell(.17,0,.5,.32,Q.chitin,.9,1).box(.04,.04,.04,.07,.5,.46,Q.red,{g:1.5,mir:!0}),x3(e,.19,.6,-.34,.1,Q.red),x3(e,-.19,.6,-.34,.1,Q.red),x3(e,0,.62,-.48,.09,Q.red),e.part(`tail`,0,.5,-.45),e.limb(0,.5,-.45,0,.9,-.66,.08,.06,Q.chitin2).limb(0,.88,-.66,0,1.25,-.42,.06,.035,Q.chitin).ball(.1,0,1.3,-.3,Q.bile,{g:1.5}).limb(0,1.28,-.26,0,1.2,-.04,.035,.003,Q.bone),e.part(`arm`,0,.45,.3);for(let t of[1,-1])e.limb(t*.14,.45,.28,t*.32,.55,.42,.045,.04,Q.chitin2).limb(t*.32,.55,.42,t*.16,.38,.7,.045,.003,Q.bone);_3(e,3,.26,.28,.42)},behemoth:e=>{e.ball(.6,0,.92,-.18,Q.chitin2,{},.8,1.35);for(let t=0;t<5;t++)e.shell(.66-Math.abs(t-1.5)*.07,0,1-t*.03+(t===1?.05:0),.42-t*.32,Q.chitin,.8,.55,{t:+(t===1||t===3)});e.ball(.32,0,.94,.76,Q.flesh,{},.9).shell(.36,0,1,.74,Q.chitin,.85,1.1).tap(.34,.2,.22,.12,.26,0,.8,.98,Q.chitin2,{rx:Math.PI/2}).box(.08,.06,.05,.17,1.03,1.03,Q.red,{g:1.6,mir:!0}).box(.05,.04,.05,.26,.96,.98,Q.red,{g:1.6,mir:!0}).limb(0,1.2,.92,0,1.62,1.12,.09,.004,Q.bone);for(let t=-2;t<=2;t++)e.cone(.025,.12,t*.06,.72,1.1,Q.bone,{rx:Math.PI},4);for(let t of[1,-1])for(let n=0;n<5;n++)e.limb(t*.3,1.4-n*.03,.36-n*.3,t*.5,1.86-n*.09,.2-n*.34,.085,.004,Q.bone);e.part(`arm`,0,.92,.8);for(let t of[1,-1])e.limb(t*.3,.95,.72,t*.62,1.05,1.02,.12,.11,Q.chitin2).limb(t*.62,1.05,1.02,t*.5,.78,1.5,.12,.07,Q.bone,6).limb(t*.5,.78,1.5,t*.14,.72,1.92,.07,.004,Q.bone,6);for(let t of[1,-1]){e.part(t>0?`legA`:`legB`,0,.78,0);for(let[n,r]of[[t,.32],[-t,-.62]]){e.ball(.22,n*.48,.76,r,Q.chitin).limb(n*.5,.74,r,n*.6,.4,r+.06,.18,.13,Q.chitin2,7).shell(.17,n*.6,.42,r+.06,Q.chitin,.9,1).limb(n*.6,.42,r+.05,n*.58,.08,r,.12,.17,Q.chitin2,7);for(let t of[-1,0,1])e.limb(n*.58+t*.09,.08,r+.1,n*.58+t*.14,.02,r+.3,.05,.004,Q.bone)}}},maw:e=>C3(e,0),elder:e=>C3(e,1),throne:e=>C3(e,2),gland:e=>{b3(e,3.6,1.7,.6),e.ball(.62,0,.75,0,Q.bile,{g:.55}).ring(.62,.13,0,.75,0,Q.flesh,{rx:1.3}).ring(.62,.1,0,.75,0,Q.chitin,{ry:.8,t:1}),x3(e,1.2,.45,0,.26),x3(e,-1.2,.45,0,.26)},node:e=>{b3(e,1.8,1.8,.5),e.ball(.32,0,.62,0,Q.flesh,{g:.4}).ring(.36,.08,0,.55,0,Q.chitin,{rx:Math.PI/2,t:1})},pit:e=>{b3(e,2.8,1.8,.5),e.cyl(.8,.95,.4,0,.55,0,Q.chitin2,{},9).cyl(.62,.62,.06,0,.77,0,Q.bile,{g:.8},9).ring(.75,.1,0,.76,0,Q.chitin,{rx:Math.PI/2,t:1});for(let t=0;t<7;t++)S3(e,Math.cos(t*.9)*.85,Math.sin(t*.9)*.7,.6,.6,Math.cos(t*.9)*-.6)},den:e=>{b3(e,2.8,1.8,.75);for(let t=0;t<4;t++)e.ball(.55-t*.07,-.75+t*.5,.75,0,Q.chitin,{t:+(t===1)},.8,1.1);S3(e,.95,0,.6,1.1,-.7),x3(e,-.9,.7,.5,.18)},barb:e=>{b3(e,1.8,1.8,.4),e.cyl(.2,.34,.8,0,.6,0,Q.chitin2).ring(.3,.08,0,.75,0,Q.chitin,{rx:Math.PI/2,t:1}),e.part(`arm`,0,1,0),e.ball(.26,0,1.1,0,Q.chitin).cone(.12,1,0,1.15,.5,Q.bone,{rx:1.5}).box(.06,.06,.03,.1,1.22,.24,Q.red,{g:1.2,mir:!0})},spore:e=>{b3(e,1.8,1.8,.4),e.cyl(.16,.3,.9,0,.6,0,Q.flesh),e.part(`arm`,0,1.1,0),e.ball(.38,0,1.2,0,Q.chitin,{t:0},.7).ring(.36,.07,0,1.2,0,Q.chitin,{rx:Math.PI/2,t:1});for(let t=0;t<5;t++)e.ball(.1,Math.cos(t*1.257)*.24,1.42,Math.sin(t*1.257)*.24,Q.bile,{g:1.1})},venom:e=>{b3(e,2.8,1.8,.6);for(let t=0;t<5;t++)e.cone(.2,1.1+t%2*.4,-.9+t*.45,.9,t%2*.4-.2,Q.chitin2,{rz:(t-2)*-.15});x3(e,0,.75,.6,.24),x3(e,.75,.6,.5,.18),e.box(1.6,.08,.2,0,1,-.3,Q.chitin,{t:1})},warren:e=>{b3(e,2.8,1.8,.85,Q.chitin2),e.cyl(.5,.55,.2,0,.55,.55,Q.dark,{rx:1},9).ring(.5,.12,0,.62,.6,Q.chitin,{rx:2.6,t:1});for(let t of[-1,1])S3(e,t*.7,.5,.4,1,t*-.5),S3(e,+t,-.3,.5,1.2,t*.5)},roost:e=>{b3(e,1.8,1.8,.45),e.cone(.45,2.4,0,1.4,0,Q.chitin2,{},7).ring(.42,.08,0,1,0,Q.chitin,{rx:Math.PI/2,t:1});for(let t=0;t<6;t++)e.cone(.09,.7,Math.cos(t)*.3,1.1+t*.2,Math.sin(t)*.3,Q.bone,{rz:-Math.cos(t)*1.1,rx:Math.sin(t)*1.1,o:!0},4);e.ball(.16,0,2.6,0,Q.bile,{g:1.2})},cathedral:e=>{b3(e,3.7,1.8,.6);for(let t=0;t<6;t++)e.ring(.8-Math.abs(t-2.5)*.1,.09,-1.2+t*.48,.5,0,Q.bone,{ry:Math.PI/2,o:!0});e.ball(.4,0,.8,0,Q.red,{g:.6}).box(2.6,.1,.18,0,1.3,0,Q.chitin,{t:1})},womb:e=>{b3(e,2.8,1.8,.7),e.ball(.8,0,.95,0,Q.flesh,{g:.25},1,.9).ring(.8,.1,0,.95,0,Q.chitin,{t:1}).ring(.8,.1,0,.95,0,Q.chitin,{ry:1.2}),S3(e,.95,.3,.5,1.5,-.4),S3(e,-.95,.3,.5,1.5,.4)},acolyte:e=>{e.gem(.19,0,.45,0,Q.ivory,{},1.35).gem(.09,0,.47,.13,Q.aeth,{g:1.5},1.2).ring(.2,.022,0,.5,0,Q.gold,{rx:Math.PI/2}).plate([[.05,.1],[.3,-.02],[.24,-.16],[.06,-.1]],.045,0,.63,0,Q.gold,{t:1,mir:!0}).gem(.075,0,.78,.02,Q.ivory,{},1.4).box(.07,.02,.03,0,.79,.07,Q.aeth,{g:1.6}).limb(0,.3,0,0,.12,0,.05,.004,Q.deep),e.part(`arm`,0,.45,0),e.gem(.06,.28,.42,.14,Q.ivory,{mir:!0},2.4).gem(.03,.28,.42,.2,Q.aeth,{g:1.5,mir:!0},2),e.part(`spin`,0,.25,0),e.ring(.21,.022,0,.2,0,Q.aeth,{rx:Math.PI/2,g:1.1});for(let t=0;t<3;t++)e.gem(.04,Math.cos(t*2.094)*.21,.2,Math.sin(t*2.094)*.21,Q.gold,{},1.6)},sworn:e=>{w3(e,1.05,{crest:2,arms:!0}),e.part(`arm`,0,.75,0);for(let t of[1,-1])e.box(.07,.07,.12,t*.3,.62,.24,Q.gold).plate([[-.03,0],[.03,0],[.045,.3],[0,.62],[-.02,.3]],.025,t*.3,.62,.28,Q.aeth,{g:1.6}).plate([[-.05,-.02],[.05,-.02],[.02,.12],[-.02,.12]],.05,t*.3,.62,.26,Q.ivory)},strider:e=>{e.ball(.27,0,.7,0,Q.deep,{},.6).shell(.31,0,.72,-.02,Q.ivory,.75,1.05).plate([[0,.28],[.17,.08],[.2,-.18],[.07,-.34],[0,-.26]],.05,0,.95,-.02,Q.gold,{t:1,mir:!0}).gem(.1,0,.76,.26,Q.aeth,{g:1.5},.9).ring(.12,.022,0,.76,.26,Q.gold).gem(.05,.13,.82,.22,Q.aeth,{g:1.3,mir:!0},1);for(let t of[1,-1]){e.part(t>0?`legA`:`legB`,0,.68,0);for(let n of[1,-1]){let r=t*n;e.ball(.075,r*.22,.7,n*.18,Q.gold).limb(r*.22,.7,n*.18,r*.5,.92,n*.36,.045,.055,Q.ivory).gem(.075,r*.5,.92,n*.36,Q.gold,{},1.2).limb(r*.5,.92,n*.36,r*.62,.4,n*.48,.065,.05,Q.ivory,4).limb(r*.62,.42,n*.48,r*.66,0,n*.52,.055,.005,Q.gold,4).box(.02,.2,.03,r*.6,.62,n*.46,Q.aeth,{g:1.1,rz:r*.2})}}e.part(`gun`,0,.7,.1),e.tap(.12,.12,.08,.08,.34,0,.62,.34,Q.deep,{rx:Math.PI/2}).box(.03,.04,.34,.06,.62,.56,Q.ivory,{mir:!0}).gem(.05,0,.62,.68,Q.aeth,{g:1.8},1)},veilwalker:e=>{w3(e,1,{crest:1,robe:Q.dark,veil:!0,arms:!0}),e.part(`arm`,0,.7,0),e.box(.06,.06,.18,.28,.62,.22,Q.gold).box(.14,.03,.03,.28,.62,.3,Q.gold).plate([[-.03,0],[.03,0],[.06,.45],[.02,.9],[-.01,.5]],.025,.28,.62,.32,Q.bile,{g:1.5})},stormcaller:e=>{w3(e,1.02,{crest:3,arms:!0,mantle:!0}),e.part(`arm`,0,.75,0);for(let t of[1,-1])e.gem(.09,t*.32,.86,.2,Q.aeth,{g:1.7},1.2).ring(.12,.014,t*.32,.86,.2,Q.gold,{rx:1.2}).limb(t*.3,.6,.16,t*.32,.76,.2,.03,.02,Q.ivory);e.part(`spin`,0,1.1,0),e.ring(.3,.02,0,1.14,-.04,Q.aeth,{g:1.4,rx:.4});for(let t=0;t<4;t++)e.gem(.035,Math.cos(t*1.571)*.3,1.14-Math.sin(t*1.571)*.12,Math.sin(t*1.571)*.28-.04,Q.gold,{},1.8)},revenant:e=>{e.ball(.3,0,.74,0,Q.aeth,{g:1.1}).gem(.18,0,.76,0,Q.white,{g:1.6}).plate([[.05,.2],[.28,.12],[.38,-.1],[.14,-.16]],.07,0,.98,0,Q.ivory,{rz:-.25,mir:!0}).plate([[.02,.26],[.16,.2],[.1,.06],[.02,.08]],.06,0,.88,.06,Q.gold,{t:1,rx:.9,mir:!0}).gem(.11,0,1.22,.05,Q.ivory,{},1.5).box(.1,.03,.04,0,1.22,.13,Q.aeth,{g:1.8});for(let t of[0,1,-1])e.limb(t*.07,1.3,0,t*.2,1.6-Math.abs(t)*.08,-.08,.03,.003,Q.gold,4);for(let t=0;t<6;t++){let n=t*1.047;e.limb(Math.cos(n)*.22,.52,Math.sin(n)*.22,Math.cos(n+.4)*.1,.06,Math.sin(n+.4)*.1,.07,.004,t%2?Q.deep:Q.aeth,4,{g:t%2?0:.9})}e.part(`arm`,0,.75,0);for(let t of[1,-1])e.gem(.09,t*.46,.84,.08,Q.ivory,{},1.7).gem(.1,t*.52,.6,.26,Q.gold,{t:1},1.8).limb(t*.52,.56,.3,t*.48,.5,.56,.05,.003,Q.aeth,4,{g:1.4});e.part(`spin`,0,.72,0),e.ring(.55,.028,0,.72,0,Q.gold,{rx:1.2},20).ring(.61,.022,0,.72,0,Q.aeth,{rx:1.9,g:1.3},20)},wisp:e=>{e.gem(.17,0,0,0,Q.ivory,{},1).gem(.1,0,.01,.13,Q.aeth,{g:1.8},1).ring(.12,.018,0,.01,.13,Q.gold).plate([[.08,.1],[.36,-.06],[.44,-.26],[.1,-.1]],.03,0,.02,0,Q.gold,{t:1,mir:!0}).limb(0,-.08,-.06,0,-.3,-.16,.05,.003,Q.aeth,4,{g:1.1}).limb(0,.12,0,0,.32,-.12,.03,.003,Q.gold,4)},aegis:e=>{e.tap(.4,.4,.62,.56,.34,0,.8,0,Q.ivory).shell(.4,0,.95,-.02,Q.ivory,.55,.9).plate([[0,.3],[.2,.16],[.24,-.16],[0,-.32]],.07,0,1.15,-.02,Q.gold,{t:1,mir:!0}).box(.64,.05,.58,0,.95,0,Q.gold).gem(.12,0,.82,.27,Q.aeth,{g:1.6},1.1).ring(.15,.025,0,.82,.26,Q.gold).box(.04,.16,.03,.2,.82,.24,Q.aeth,{g:1,mir:!0}).box(.3,.12,.34,0,.6,0,Q.deep);for(let t of[1,-1]){e.part(t>0?`legA`:`legB`,0,.7,0);for(let n of[1,-1]){let r=t*n;e.ball(.11,r*.3,.68,n*.2,Q.gold).limb(r*.3,.68,n*.2,r*.44,.44,n*.34,.1,.09,Q.ivory,6).tap(.24,.22,.13,.13,.34,r*.46,.22,n*.36,Q.ivory).box(.05,.2,.03,r*.46,.26,n*.36+.1,Q.aeth,{g:.9}).tap(.32,.34,.22,.22,.08,r*.46,.04,n*.38,Q.gold)}}e.part(`gun`,0,.9,0);for(let t of[1,-1])e.box(.18,.2,.3,t*.44,.96,0,Q.ivory).tap(.2,.32,.12,.2,.06,t*.44,1.09,0,Q.gold,{t:1}).cyl(.07,.09,.4,t*.44,.96,.32,Q.deep,{rx:Math.PI/2}).ring(.09,.022,t*.44,.96,.38,Q.gold).ring(.09,.022,t*.44,.96,.52,Q.gold).gem(.075,t*.44,.96,.54,Q.aeth,{g:1.7},1)},prism:e=>{e.gem(.3,0,1.75,0,Q.ivory,{},.85).ring(.32,.035,0,1.75,0,Q.gold,{rx:Math.PI/2}).plate([[.02,.24],[.2,.1],[.42,-.2],[.14,-.14],[.02,-.34]],.05,0,1.95,-.02,Q.gold,{t:1,mir:!0}).gem(.09,0,2.08,-.04,Q.aeth,{g:1.4},1.6);for(let t of[1,-1]){e.part(t>0?`legA`:`legB`,0,1.7,0);for(let n of[1,-1]){let r=t*n;e.ball(.08,r*.24,1.7,n*.14,Q.gold).limb(r*.24,1.7,n*.14,r*.62,1.32,n*.34,.05,.06,Q.gold,6).gem(.1,r*.62,1.3,n*.34,Q.aeth,{g:1},1.2).limb(r*.62,1.3,n*.34,r*.68,.62,n*.4,.075,.055,Q.ivory,4).limb(r*.68,.64,n*.4,r*.72,0,n*.44,.06,.005,Q.ivory,4).ring(.075,.02,r*.68,.64,n*.4,Q.gold,{rx:Math.PI/2},8)}}e.part(`gun`,0,1.75,0),e.gem(.13,0,1.68,.36,Q.aeth,{g:1.9},1).ring(.19,.025,0,1.68,.36,Q.gold).limb(.34,1.72,.12,.12,1.68,.52,.045,.01,Q.deep,4).limb(-.34,1.72,.12,-.12,1.68,.52,.045,.01,Q.deep,4)},pilgrim:e=>{e.plate([[0,.98],[.2,.62],[.36,.1],[.34,-.44],[.16,-.76],[0,-.68]],.14,0,-.1,0,Q.ivory,{mir:!0}).plate([[0,.8],[.13,.5],[.25,.06],[.22,-.38],[0,-.5]],.05,0,-.01,0,Q.deep,{mir:!0}).plate([[.2,.62],[.36,.1],[.34,-.44],[.27,-.42],[.29,.08],[.16,.56]],.1,0,.02,0,Q.gold,{t:1,mir:!0}),e.gem(.17,0,.2,.02,Q.aeth,{g:1.7},1.5).box(.05,.05,1.5,0,-.2,.05,Q.gold);for(let t=0;t<3;t++)e.limb(.3,.02,.26-t*.32,.14,.46,.18-t*.32,.035,.02,Q.gold).limb(-.3,.02,.26-t*.32,-.14,.46,.18-t*.32,.035,.02,Q.gold).box(.3,.035,.045,0,.47,.17-t*.32,Q.gold);e.plate([[.42,.3],[.62,.66],[.7,.08],[.6,-.62],[.46,-.3]],.06,0,0,0,Q.ivory,{mir:!0,rz:.18}).gem(.08,.58,.1,-.5,Q.aeth,{g:1.5,mir:!0},1.7).gem(.1,0,-.1,-.86,Q.aeth,{g:1.6,rx:Math.PI/2},2).gem(.09,0,.02,.96,Q.gold,{rx:Math.PI/2},2)},skylance:e=>{e.gem(.17,0,0,.05,Q.ivory,{rx:Math.PI/2},4).gem(.08,0,.09,.26,Q.aeth,{g:1.6},1).box(.05,.03,.7,0,.13,-.1,Q.gold).plate([[.08,.2],[.34,-.12],[.72,.16],[.6,-.26],[.3,-.42],[.08,-.3]],.05,0,0,0,Q.ivory,{mir:!0}).plate([[.42,-.04],[.8,.34],[.64,-.2],[.44,-.26]],.035,0,.045,0,Q.gold,{t:1,mir:!0}).box(.24,.02,.04,.26,.035,-.2,Q.aeth,{g:1.1,ry:.5,mir:!0}).gem(.07,.14,0,-.5,Q.aeth,{g:1.7,rx:Math.PI/2,mir:!0},2).plate([[0,-.3],[.04,-.3],[.04,-.7],[0,-.62]],.02,0,.14,0,Q.gold,{mir:!0})},nullship:e=>{e.ball(.34,0,0,0,Q.deep,{},.55,1.2).shell(.4,0,.04,-.04,Q.ivory,.55,1.2).plate([[0,.34],[.14,.12],[.18,-.24],[0,-.42]],.05,0,.26,-.04,Q.gold,{t:1,mir:!0}).gem(.15,0,.32,0,Q.bile,{g:1.6},1.2).plate([[.3,.3],[.46,.86],[.56,.2],[.58,-.5],[.36,-.36]],.09,0,0,0,Q.ivory,{mir:!0}).box(.03,.03,.6,.47,.055,.1,Q.bile,{g:1.2,mir:!0}).gem(.1,.56,0,-.56,Q.gold,{t:1,mir:!0},1.8).gem(.08,.2,-.02,-.5,Q.aeth,{g:1.6,mir:!0},1),e.part(`spin`),e.ring(.68,.035,0,.02,0,Q.gold,{rx:Math.PI/2},20);for(let t=0;t<4;t++)e.gem(.06,Math.cos(t*1.571)*.68,.02,Math.sin(t*1.571)*.68,Q.aeth,{g:1.2},1.8)},eidolon:e=>{e.gem(.5,0,.25,0,Q.deep,{},2).plate([[0,.5],[.34,.26],[.42,-.1],[0,-.2]],.09,0,.95,0,Q.ivory,{mir:!0}).tap(.5,.4,.2,.18,.3,0,1.12,0,Q.ivory).gem(.24,0,.62,.34,Q.aeth,{g:1.7},1.5).ring(.28,.04,0,.62,.34,Q.gold).plate([[0,.42],[.1,.38],[.2,-.3],[0,-.5]],.05,0,.12,.36,Q.gold,{t:1,rx:1.45,mir:!0}).gem(.2,0,1.5,.05,Q.ivory,{},1.5).box(.22,.05,.06,0,1.5,.19,Q.aeth,{g:2}).box(.04,.2,.05,0,1.42,.18,Q.gold);for(let t=-3;t<=3;t++)e.limb(t*.06,1.7,0,t*.2,2.3-Math.abs(t)*.13,-.12,.045,.004,Q.gold,4);for(let t of[1,-1])e.plate([[.24,.14],[.66,.06],[.76,-.18],[.28,-.16]],.14,0,1.12,0,Q.gold,{t:1,rz:.2,mir:!1},t).limb(t*.6,1.05,0,t*.72,.7,.2,.09,.07,Q.ivory,6).limb(t*.72,.7,.2,t*.6,.5,.56,.08,.05,Q.gold,6).gem(.1,t*.58,.48,.66,Q.aeth,{g:1.9},1.2);for(let t=0;t<6;t++){let n=t*1.047;e.limb(Math.cos(n)*.32,.1,Math.sin(n)*.32,Math.cos(n+.3)*.16,-.95,Math.sin(n+.3)*.16,.13,.005,t%2?Q.ivory:Q.deep,4)}for(let t of[-1,1]){e.part(t<0?`wingL`:`wingR`,t*.4,1,0);for(let n=0;n<5;n++)e.limb(t*.42,1.05-n*.06,-.14,t*(1.75-n*.2),1.7-n*.5,-.34-n*.04,.1,.006,n%2?Q.aeth:Q.ivory,4,{g:n%2?1.1:0,t:+(n===0)})}e.part(`spin`,0,.3,0),e.ring(1,.04,0,.1,0,Q.gold,{rx:1.3},26).ring(1.12,.03,0,.1,0,Q.aeth,{rx:1.8,g:1.4},26)},nexus:e=>{T3(e,3.9,2.9);for(let[t,n]of[[-1.15,.6],[1.15,.6],[-1.15,-.6],[1.15,-.6]])E3(e,t,n,.3,.26,1.4);e.cyl(.55,.95,.8,0,.7,0,Q.ivory,{},6).cyl(.62,.62,.1,0,1.12,0,Q.gold,{t:1},6),e6(e,2.1,.5,2)},pylon:e=>{e.cyl(.6,.75,.2,0,.1,0,Q.ivory,{},6).cyl(.4,.5,.12,0,.26,0,Q.gold,{t:1},6),e6(e,1.15,.36,1)},well:e=>{T3(e,3.8,1.8),e.cyl(.62,.75,.6,0,.55,0,Q.ivory,{},8).ball(.5,0,.95,0,Q.bile,{g:.6}).ring(.6,.07,0,.9,0,Q.gold,{rx:Math.PI/2,t:1}),E3(e,1.3,0,.3,.2,.9),E3(e,-1.3,0,.3,.2,.9)},gate:e=>{T3(e,3.9,2.9),e.ring(1,.16,0,1.25,0,Q.ivory,{},18).ring(1.12,.06,0,1.25,0,Q.gold,{t:1},18).cyl(.86,.86,.04,0,1.25,0,Q.aeth,{rx:Math.PI/2,g:.8},16),E3(e,1.45,0,.3,.24,1.3),E3(e,-1.45,0,.3,.24,1.3)},runeforge:e=>{T3(e,2.9,1.9),e.cyl(.5,.75,.7,0,.65,0,Q.ivory,{},4).box(.9,.16,.5,0,1.08,0,Q.gold,{t:1}).gem(.18,0,1.4,0,Q.amber,{g:1.4}),e.part(`spin`,0,1.4,0);for(let t=0;t<4;t++)e.box(.2,.26,.04,Math.cos(t*1.571)*.7,1.4,Math.sin(t*1.571)*.7,Q.aeth,{g:1,ry:-t*1.571+1.571})},lance:e=>{e.cyl(.65,.8,.2,0,.1,0,Q.ivory,{},6).cyl(.2,.42,.8,0,.6,0,Q.ivory,{},4).ring(.34,.05,0,.75,0,Q.gold,{rx:Math.PI/2,t:1}),e.part(`gun`,0,1.3,0),e.gem(.26,0,1.4,0,Q.aeth,{g:1.4},1.4).gem(.1,.36,1.35,0,Q.gold,{mir:!0},2.2)},core:e=>{T3(e,2.9,1.9),e.cyl(.55,.7,.5,0,.55,0,Q.deep,{},8),e6(e,1.4,.34,2),E3(e,.95,0,.3,.18,1),E3(e,-.95,0,.3,.18,1)},sanctum:e=>{T3(e,2.9,1.9);for(let t of[-1,1])e.box(.1,1.6,.4,t*.6,1.05,0,Q.ivory,{rz:t*-.3}).box(.05,1.3,.12,t*.66,1.05,.2,Q.aeth,{rz:t*-.3,g:1.1});e.gem(.24,0,.8,0,Q.gold,{t:1},1.8)},archive:e=>{T3(e,2.9,1.9),e.ball(.62,0,.75,0,Q.ivory,{},.8).ring(.66,.06,0,.75,0,Q.gold,{rx:Math.PI/2,t:1}),E3(e,0,-.45,.6,.26,1.5),e.part(`spin`,0,1.3,0);for(let t=0;t<5;t++)e.gem(.09,Math.cos(t*1.257)*.85,1.35,Math.sin(t*1.257)*.85,Q.aeth,{g:1.5})},forgeworks:e=>{T3(e,2.9,1.9),e.box(1.4,.8,1.1,0,.7,0,Q.ivory).box(.8,.5,.06,0,.6,.57,Q.aeth,{g:1}).box(1.5,.1,.4,0,1.15,0,Q.gold,{t:1}).gem(.25,.85,1.05,0,Q.gold,{mir:!0},2)},observatory:e=>{T3(e,2.9,1.9),e.cyl(.45,.6,.6,0,.6,0,Q.ivory,{},8),e.part(`gun`,0,1,0),e.ball(.5,0,1.1,0,Q.deep).cyl(.18,.24,.9,0,1.4,.35,Q.gold,{rx:.8,t:1}).gem(.16,0,1.75,.68,Q.aeth,{g:1.5},1)},astral:e=>{T3(e,3.9,2.9);for(let t of[-1,1])e.box(.2,2,.5,t*1.15,1.2,0,Q.ivory,{rz:t*.3}).gem(.22,t*.85,2.3,0,Q.gold,{t:1},2);e6(e,1.35,.42,1)},beacon:e=>{T3(e,2.9,1.9),E3(e,0,0,.3,.42,1.7);for(let t of[-1,1])E3(e,t*.85,0,.3,.2,.9);e.part(`spin`,0,2,0),e.ring(.7,.05,0,1.9,0,Q.aeth,{rx:1.3,g:1.4}).ring(.85,.04,0,1.9,0,Q.gold,{rx:1.8})},_shards:e=>{let t=2072544,n=7658751;e.gem(.26,-.5,.38,0,t,{g:.3,rz:.25},2.4).gem(.3,.05,.5,-.05,t,{g:.4},2.6).gem(.22,.52,.32,.08,t,{g:.3,rz:-.35},2.2).gem(.14,.25,.16,.28,n,{g:.4,rx:.5},2).gem(.13,-.24,.16,.26,n,{g:.4,rx:.4},2).gem(.09,-.78,.14,.16,n,{g:.4,rz:.5},2).gem(.09,.78,.14,.2,n,{g:.4,rz:-.5},2).tap(1.5,.6,1.1,.36,.1,0,.05,.02,3816034)},_ichor:e=>{e.cyl(.7,1.4,.5,0,.2,0,4867424,{},9).cyl(.52,.52,.08,0,.44,0,Q.bile,{g:1.2},9);for(let t=0;t<7;t++)e.cone(.3,.6,Math.cos(t*.9)*1.35,.15,Math.sin(t*.9)*.7,3814992,{rz:-Math.cos(t)*.3},5)},_load_covenant_1:e=>{e.tap(.3,.2,.36,.26,.08,0,.4,.44,Q.dark),t6(e,0,.5,.46,1.35)},_load_covenant_2:e=>{e.cyl(.13,.13,.26,0,.52,.44,Q.bile,{g:1}).cyl(.15,.15,.05,0,.38,.44,Q.steel).cyl(.15,.13,.05,0,.67,.44,Q.steel).ring(.06,.018,0,.72,.44,Q.brass);for(let t=0;t<4;t++)e.box(.025,.26,.025,Math.cos(t*1.571+.785)*.135,.52,.44+Math.sin(t*1.571+.785)*.135,Q.steel)},_load_skarn_1:e=>t6(e,0,.56,-.14,1.5),_load_skarn_2:e=>{e.ball(.19,0,.6,-.16,Q.bile,{g:1},.9).ring(.18,.03,0,.6,-.16,Q.flesh,{},10).ring(.18,.03,0,.6,-.16,Q.flesh,{ry:1.571},10)},_load_aelyth_1:e=>{t6(e,0,.44,.46,1.3),e.ring(.27,.018,0,.5,.46,Q.gold,{rx:Math.PI/2})},_load_aelyth_2:e=>{e.ball(.15,0,.5,.42,Q.bile,{g:1.1}).ring(.2,.018,0,.5,.42,Q.gold,{rx:Math.PI/2}).ring(.2,.018,0,.5,.42,Q.gold,{rx:.5})},_egg:e=>{e.ball(.17,0,.13,0,Q.flesh,{g:.35},.7,1.7).ball(.06,0,.17,.24,Q.bile,{g:1})},_addon:e=>{e.box(.5,.5,.5,0,.3,0,Q.steel).box(.4,.1,.4,0,.6,0,Q.brass,{t:1}).cyl(.03,.03,.6,0,.9,0,Q.dark).ball(.08,0,1.2,0,Q.aeth,{g:1.4})}},r6={necropolis:[e=>{e.box(.94,2.6,.94,0,1.3,0,2894410).box(1,.1,1,0,2.2,0,4866936).box(.06,1.8,.4,.48,1.3,0,0xff3f9a,{g:1.1}).cone(.6,.8,0,3,0,1841715,{ry:.785},4)},e=>{e.box(.94,1.7,.94,0,.85,0,3617372).box(.5,.06,.96,0,1.2,.01,4842751,{g:1.1}).box(.96,.06,.5,.01,.7,0,4842751,{g:1.1}).box(.3,.7,.12,0,2,0,5591164).box(.6,.12,.12,0,2.15,0,5591164)},e=>{e.box(.22,.34,.09,0,.17,0,4867696).box(.3,.06,.16,0,.03,0,3617372)}],blightmire:[e=>{e.cyl(.2,.36,1.9,0,.95,0,3878725,{},7).add(new ah(.85,9,5,0,6.3,0,1.6),0,1.75,0,8007530).ball(.13,.4,2.2,.3,0xb6f04a,{g:1}).ball(.1,-.4,2.25,.2,0xb6f04a,{g:1})},e=>{e.cyl(.28,.5,1.2,0,.6,0,3095098,{rz:.12},6).cone(.12,1.1,.35,1.4,0,3095098,{rz:-.8}).cone(.12,1,-.3,1.4,.1,3095098,{rz:.7}).add(new ah(.4,8,4,0,6.3,0,1.6),.35,.8,.3,4173452,{g:.4})},e=>{e.cyl(.03,.05,.2,0,.1,0,5918824).cone(.13,.12,0,.24,0,5230752,{g:.6},7)}],reliquary:[e=>{e.cyl(.34,.4,2,0,1,0,0xd9d3ea,{},8).box(.96,.22,.96,0,.11,0,0xb9b1d6).box(.9,.2,.9,0,2.05,0,0xb9b1d6).gem(.2,0,2.6,0,8378623,{g:1})},e=>{e.gem(.42,0,.9,0,9419007,{g:.35,rz:.15},2.6).gem(.26,.32,.5,.2,0xb79bff,{g:.4,rz:-.4},2.3).gem(.22,-.3,.42,.22,9419007,{g:.4,rz:.5},2.2)},e=>{e.box(.28,.12,.2,0,.06,0,0xcfc8e6,{ry:.5}).box(.14,.1,.12,.2,.05,.12,0xb9b1d6,{ry:1})}],forge:[e=>{for(let[t,n,r]of[[-.25,-.2,2.1],[.25,-.22,1.6],[0,.24,1.2],[.32,.25,.8],[-.34,.26,.7]])e.cyl(.27,.29,r,t,r/2,n,3813432,{},6);e.box(.1,.9,.05,-.05,.5,.5,0xff6a2a,{g:1.2})},e=>{e.cyl(.35,.47,1.5,0,.75,0,5390922,{},8).cyl(.42,.42,.14,0,1.4,0,8018498).cyl(.28,.28,.06,0,1.5,0,0xff7a2a,{g:1.4}).box(.16,.16,1,0,.8,0,8018498)},e=>{e.cyl(.1,.16,.14,0,.07,0,4864576,{},6).ball(.05,.02,.14,0,0xff6a2a,{g:1.2})}]},i6={scale:1,bulk:1,height:1,spikes:1,glow:1,hue:0,tint:1},a6=(e,t=i6)=>{let n=new l3(t);return(n6[e]??n6.cell)(n),n.done()},o6={uFog:{value:null},uMap:{value:new J(1,1)},uTime:{value:0},uFogOn:{value:1}},s6=new bd(new Uint8Array([70,150,255]),3,1,yr);s6.minFilter=s6.magFilter=Sn,s6.needsUpdate=!0;var c6=`vec4 fg = texture2D(uFog, vW.xz / uMap); float fogV = mix(1.0, fg.r, uFogOn);`;function l6(e=1){let t=new gh({vertexColors:!0,gradientMap:s6});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,o6,{uGlow:{value:e}}),t.vertexShader=`attribute vec2 aFx; attribute vec3 aEdge; varying vec3 vE; attribute vec3 iTeam; attribute vec4 iFx; varying vec2 vA; varying vec3 vTeam; varying vec4 vI; varying vec3 vW; varying float vLY;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vA = aFx; vE = aEdge; vTeam = iTeam; vI = iFx; vLY = position.y; vW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=`uniform sampler2D uFog; uniform vec2 uMap; uniform float uTime, uFogOn, uGlow; varying vec3 vE; varying vec2 vA; varying vec3 vTeam; varying vec4 vI; varying vec3 vW; varying float vLY;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        if (vI.x < 1.0) { float dz = fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711, 0.00583)))); if (dz > vI.x) discard; }
        float edge = 0.0; if (vI.z < 1.0) { float lim = vI.z * 2.8; if (vLY > lim) discard; edge = smoothstep(lim - 0.12, lim, vLY); }
        diffuseColor.rgb = mix(diffuseColor.rgb, vTeam, vA.x * 0.9);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vA.y * uGlow * vI.w * (0.9 + 0.1 * sin(uTime * 3.0 + vW.x)) + vec3(1.0, 0.85, 0.7) * vI.y + vec3(0.6, 0.85, 1.0) * edge * 1.5;`).replace(`#include <opaque_fragment>`,`${c6} float rim = step(0.7, 1.0 - max(dot(normalize(normal), normalize(vViewPosition)), 0.0)); outgoingLight += diffuseColor.rgb * (rim * 0.35 + 0.07);
        // Leaded bevel: a bright line on dark creases facing the light, a dark line on pale surfaces and creases facing away.
        float ed = min(vE.x, min(vE.y, vE.z)), ew = max(fwidth(ed) * 1.1, 0.008), bv = (1.0 - smoothstep(ew * 0.6, ew * 1.5, ed)) * (1.0 - min(1.0, vA.y)); vec3 upV = normalize((viewMatrix * vec4(0.35, 0.9, 0.25, 0.0)).xyz); float lit = smoothstep(-0.1, 0.35, dot(normalize(normal), upV));
        float lum = dot(outgoingLight, vec3(0.3, 0.59, 0.11)); lit *= 1.0 - smoothstep(0.22, 0.42, lum); outgoingLight = mix(outgoingLight, mix(outgoingLight * 0.32, outgoingLight * 1.35 + diffuseColor.rgb * 0.25 + 0.03, lit), bv * 0.8); outgoingLight *= fogV;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`unit`,t}function u6(e=.026){return new mh({side:1,uniforms:{uW:{value:e}},vertexShader:`attribute vec3 aOut; attribute vec4 iFx; uniform float uW; varying vec4 vI; varying float vLY; void main(){ vI = iFx; vLY = position.y; vec4 mv = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); mv.xyz += normalize(mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix) * aOut + 1e-6) * uW * clamp(-mv.z / 17.0, 1.0, 2.2); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec4 vI; varying float vLY; void main(){ if (vI.x < 0.9) discard; if (vI.z < 1.0 && vLY > vI.z * 2.8) discard; gl_FragColor = vec4(0.012, 0.008, 0.025, 1.0); }`})}var d6={necropolis:{a:4933746,b:4078690,c:6051720,cliff:2762568,edge:1907254,hazard:1714762,hazard2:0xff3f9a,key:0xbfc2ff,keyI:2.3,fill:0xff5fae,amb:8026312,ambI:1.5,sky:722968,weather:0x9fb4ff,fall:14},blightmire:{a:3493951,b:2769464,c:4874562,cliff:2763315,edge:1451295,hazard:2054708,hazard2:0xb6f04a,key:0xc9ffe2,keyI:2.2,fill:0xa6ff5a,amb:5212792,ambI:1.6,sky:397840,weather:0xb8ff6a,fall:-.5},reliquary:{a:8222374,b:7103894,c:9537974,cliff:5722250,edge:4867192,hazard:854564,hazard2:5929983,key:0xf2f4ff,keyI:2.1,fill:0xffcf7a,amb:8292056,ambI:1.3,sky:525856,weather:0xffe9b0,fall:.25},forge:{a:5522250,b:4601919,c:6836312,cliff:2892328,edge:1840152,hazard:0xb8300e,hazard2:0xffb02e,key:0xffd0a0,keyI:2.4,fill:5211903,amb:9068656,ambI:1.5,sky:1181706,weather:0xff9a4a,fall:1.2}},f6=null,p6=()=>{s6.dispose(),f6?.dispose()},m6=1.35,h6=2.3,$=new Y,g6=new Y,_6=new ss,v6=new ss,y6=new ss,b6=new uo,x6=new _s,S6=new Y(1,1,1),C6=class{parts=[];cap=0;n=0;src;group;mat;line;shadow;constructor(e,t,n,r,i=16,a=!0){this.src=e,this.group=t,this.mat=n,this.line=r,this.shadow=a,this.grow(i)}grow(e){let t=this.parts;this.cap=e,this.parts=this.src.map((n,r)=>{let i=n.geo.clone(),a=new xd(new Float32Array(e*3),3),o=new xd(new Float32Array(e*4),4);i.setAttribute(`iTeam`,a),i.setAttribute(`iFx`,o);let s=new nf(i,this.mat,e),c=new nf(i,this.line,e);c.instanceMatrix=s.instanceMatrix;for(let e of[s,c])e.frustumCulled=!1,e.count=0,e.visible=!1,this.group.add(e);s.castShadow=this.shadow,s.receiveShadow=!0;let l=t[r];return l&&(s.instanceMatrix.array.set(l.mesh.instanceMatrix.array),a.array.set(l.team.array),o.array.set(l.fx.array),this.drop(l)),{p:n,mesh:s,line:c,team:a,fx:o}})}drop(e){this.group.remove(e.mesh,e.line),e.mesh.dispose(),e.line.dispose(),e.mesh.geometry.dispose()}add(){return this.n>=this.cap&&this.grow(this.cap*2),this.n++}set(e,t,n,r,i,a,o,s){let c=this.parts[e];c.mesh.setMatrixAt(t,n),c.team.setXYZ(t,r.r,r.g,r.b),c.fx.setXYZW(t,i,a,o,s)}flush(){for(let e of this.parts){let t=this.n>0;e.mesh.visible=e.line.visible=t,e.mesh.count=e.line.count=this.n,t&&(e.mesh.instanceMatrix.needsUpdate=!0,e.team.needsUpdate=!0,e.fx.needsUpdate=!0)}}dispose(){for(let e of this.parts)this.drop(e);this.parts=[]}},w6=class e{r;scene=new vc;cam=new Tg(34,1,1,220);composer=null;canvas;g;map;ter;team=-1;cx=10;cz=10;zoom=24;shake=0;time=0;alpha=1;vh;batches=new Map;anims=new Map;mats=[];outline;fogData;fogTex;fogGoal;pool=[];flashes=[];beams=[];beamGeo=new hu;beamPos;beamCol;rings=[];P=2600;pPos;pCol;pVel;pLife;pSize;pi=0;pGeo=new hu;weather;wVel=0;sel;selected=new Set;hover=0;ghost=null;ghostId=``;zoneM=[];colors=Te.map(e=>new X(e));neutral=new X(8947865);sun;ground;decor=[];pal;lines=[];onEvent=null;flat=new X;high;constructor(e,t,n,r){this.canvas=e,this.g=n,this.map=t,this.team=r,this.ter=ie(t),this.pal=d6[t.world];let i=we.quality;this.high=i===`high`?2:+(i===`medium`),this.r=new x4({canvas:e,antialias:i!==`low`,powerPreference:`high-performance`}),this.r.shadowMap.enabled=i!==`low`,this.r.shadowMap.type=1,this.r.toneMapping=4,this.r.toneMappingExposure=1.15,this.scene.background=new X(this.pal.sky),this.outline=u6();let a=t.w*t.h;this.fogData=new Uint8Array(a*4),this.fogGoal=new Uint8Array(a*2),this.fogTex=new bd(this.fogData,t.w,t.h,gr),this.fogTex.magFilter=this.fogTex.minFilter=Tn,o6.uFog.value=this.fogTex,o6.uMap.value.set(t.w,t.h),o6.uFogOn.value=r<0?0:1,this.vh=new Float32Array((t.w+1)*(t.h+1)),this.terrain();let o=new pg(this.pal.amb,this.pal.cliff,this.pal.ambI);this.sun=new r_(this.pal.key,this.pal.keyI),this.sun.castShadow=i!==`low`;let s=i===`high`?2048:1024;this.sun.shadow.mapSize.set(s,s);let c=this.sun.shadow.camera;c.left=-26,c.right=26,c.top=24,c.bottom=-24,c.near=5,c.far=90,this.sun.shadow.bias=-.0015,this.sun.shadow.normalBias=.04;let l=new r_(this.pal.fill,.7);l.position.set(-20,12,-18),this.scene.add(o,this.sun,this.sun.target,l);for(let e=0;e<[4,8,14][this.high];e++){let e=new e_(0xffffff,0,9,1.6);this.pool.push(e),this.scene.add(e)}this.beamPos=new Float32Array(16200),this.beamCol=new Float32Array(16200),this.beamGeo.setAttribute(`position`,new Tl(this.beamPos,3).setUsage(ba)),this.beamGeo.setAttribute(`color`,new Tl(this.beamCol,3).setUsage(ba));let u=new vd(this.beamGeo,new ed({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));u.frustumCulled=!1,this.scene.add(u),this.pPos=new Float32Array(this.P*3).fill(-99),this.pCol=new Float32Array(this.P*3),this.pVel=new Float32Array(this.P*3),this.pLife=new Float32Array(this.P*2),this.pSize=new Float32Array(this.P),this.pGeo.setAttribute(`position`,new Tl(this.pPos,3)),this.pGeo.setAttribute(`color`,new Tl(this.pCol,3)),this.pGeo.setAttribute(`size`,new Tl(this.pSize,1));let d=new mh({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float size; attribute vec3 color; varying vec3 c; void main(){ c = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * 620.0 / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 c; void main(){ vec2 d = abs(gl_PointCoord - 0.5); if (d.x + d.y > 0.5) discard; gl_FragColor = vec4(c, 1.0); }`}),f=new hf(this.pGeo,d);f.frustumCulled=!1,this.scene.add(f);let p=i===`low`?250:700,m=new Float32Array(p*3);for(let e=0;e<p;e++)m[e*3]=Math.random()*60,m[e*3+1]=Math.random()*18,m[e*3+2]=Math.random()*50;let h=new hu;h.setAttribute(`position`,new Tl(m,3)),this.wVel=this.pal.fall;let g=this.pal.fall>5;this.weather=new hf(h,new mh({transparent:!0,depthWrite:!1,blending:2,uniforms:{c:{value:new X(this.pal.weather)},rain:{value:+!!g}},vertexShader:`uniform float rain; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = (rain > 0.5 ? 340.0 : 70.0) / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 c; uniform float rain; void main(){ vec2 p = gl_PointCoord - 0.5; if (rain > 0.5) { if (abs(p.x) > 0.045) discard; gl_FragColor = vec4(c, 0.16); } else { float d = length(p); if (d > 0.5) discard; gl_FragColor = vec4(c, 0.5 * (1.0 - d * 2.0)); } }`})),this.weather.frustumCulled=!1,we.motion&&this.scene.add(this.weather),this.sel=new nf(new ih(.9,1,36).rotateX(-Math.PI/2),new ed({transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),420),this.sel.frustumCulled=!1,this.sel.setColorAt(0,this.neutral),this.scene.add(this.sel),this.cam.layers.enableAll(),this.resize(),this.fog(!0)}terrain(){let{w:e,h:t}=this.map,n=this.ter,r=this.vh,i=(t,n)=>n*e+t,a=new Float32Array(e*t);for(let r=0;r<t;r++)for(let o=0;o<e;o++){let s=i(o,r);if(!n.ramp[s]){a[s]=n.height[s];continue}let c=9,l=-1,u=99,d=99;for(let a=-9;a<=9;a++)for(let f=-9;f<=9;f++){let p=o+f,m=r+a;if(p<0||m<0||p>=e||m>=t)continue;let h=i(p,m);if(n.ramp[h]||!n.walk[h])continue;let g=Math.hypot(f,a),_=n.height[h];(_<n.height[s]||_===n.height[s]&&c>_)&&(g<u||_<c)&&_<=c&&(u=_<c?g:Math.min(u,g),c=_),(_>l||_===l&&g<d)&&(l=_,d=g)}a[s]=l<=c||c===9?n.height[s]:c+(l-c)*(u/(u+d))}for(let o=0;o<=t;o++)for(let s=0;s<=e;s++){let c=9,l=0,u=0,d=-1,f=0,p=0;for(let[r,m]of[[-1,-1],[0,-1],[-1,0],[0,0]]){let h=s+r,g=o+m;if(h<0||g<0||h>=e||g>=t)continue;let _=i(h,g);p++,c=Math.min(c,n.height[_]),n.ramp[_]?(l+=a[_],u++):n.walk[_]&&(d=n.height[_]),n.hazard[_]&&f++}r[o*(e+1)+s]=(u&&d<0?l/u:u?d:c)*m6-(f===p?.5:0)}let o=[],s=[],c=[];for(let a=0;a<=t;a++)for(let c=0;c<=e;c++){o.push(c,r[a*(e+1)+c],a);let l=0,u=0;for(let[r,o]of[[-1,-1],[0,-1],[-1,0],[0,0]]){let s=c+r,d=a+o;s<0||d<0||s>=e||d>=t||(l+=n.hazard[i(s,d)]/4,u=Math.max(u,n.ramp[i(s,d)]))}s.push(l,u)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+1,o=i+e+1,s=o+1;Math.abs(r[i]-r[s])<Math.abs(r[a]-r[o])?c.push(i,o,s,i,s,a):c.push(i,o,a,a,o,s)}let l=new hu;l.setAttribute(`position`,new tu(o,3)),l.setAttribute(`aKind`,new tu(s,2)),l.setIndex(c),l.computeVertexNormals(),this.ground&&(this.scene.remove(this.ground),this.ground.geometry.dispose()),this.ground=new vd(l,this.ground?.material??function(e){let t=new gh({color:0xffffff,gradientMap:s6}),n=e=>({value:new X(e)});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,o6,{uVor:{value:function(){if(f6)return f6;let e=new Float32Array(576),t=new Float32Array(576),n=new Uint8Array(2359296),r=9001,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<576;n++)e[n]=i(),t[n]=i();for(let r=0;r<768;r++)for(let i=0;i<768;i++){let a=(i+.5)*.03125,o=(r+.5)*.03125,s=Math.floor(a),c=Math.floor(o),l=9,u=0,d=0,f=0,p=0,m=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=(c+n+24)%24*24+(s+r+24)%24,h=s+r+e[i]-a,g=c+n+t[i]-o,_=h*h+g*g;_<l&&(l=_,u=i,d=h,f=g,p=r,m=n)}let h=9;for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){if(!r&&!n)continue;let i=s+p+r,l=c+m+n,u=(l+48)%24*24+(i+48)%24,g=i+e[u]-a,_=l+t[u]-o,v=g-d,y=_-f,b=Math.hypot(v,y);b>.001&&(h=Math.min(h,.5*((d+g)*v+(f+_)*y)/b))}let g=(r*768+i)*4;n[g]=Math.min(255,h*510),n[g+1]=e[u]*255,n[g+2]=t[u]*255,n[g+3]=255}return f6=new bd(n,768,768,gr),f6.wrapS=f6.wrapT=yn,f6.magFilter=Tn,f6.minFilter=er,f6.generateMipmaps=!0,f6.anisotropy=4,f6.needsUpdate=!0,f6}()},cA:n(e.a),cB:n(e.b),cC:n(e.c),cCliff:n(e.cliff),cEdge:n(e.edge),cHz:n(e.hazard),cHz2:n(e.hazard2)}),t.vertexShader=`attribute vec2 aKind; varying vec2 vK; varying vec3 vW; varying vec3 vWN;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vK = aKind; vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normal;`),t.fragmentShader=`uniform sampler2D uFog; uniform vec2 uMap; uniform float uTime, uFogOn; uniform vec3 cA, cB, cC, cCliff, cEdge, cHz, cHz2; varying vec2 vK; varying vec3 vW; varying vec3 vWN;
      uniform sampler2D uVor; vec3 vor(vec2 x){ vec3 t = texture2D(uVor, x / 24.0).rgb; return vec3(t.x * 0.5, t.yz); }
      `+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        ${c6} vec3 v = vor(vW.xz * 0.55); vec3 v2 = vor(vW.xz * 0.13 + 7.0); vec3 g = mix(cA, cB, step(0.5, v.y)); g = mix(g, cC, step(0.8, v.z) * 0.45); g *= 0.86 + 0.22 * v2.y; g = mix(mix(cEdge, g, 0.5), g, smoothstep(0.01, 0.035, v.x)); vec3 glowC = vec3(0.0);
        float steep = 1.0 - smoothstep(0.55, 0.85, vWN.y); vec3 cv = vor(vec2(vW.x + vW.z, vW.y * 1.6) * 1.1); g = mix(g, mix(cEdge, cCliff * (0.8 + 0.5 * cv.y), smoothstep(0.02, 0.07, cv.x)), steep);
        if (vK.y > 0.5) { g = mix(g, g * 1.25, step(0.5, fract((vW.x + vW.z) * 0.9)) * 0.5); }
        float bl = smoothstep(0.35, 0.6, fg.g + (v.x - 0.2) * 0.35); if (bl > 0.0) { vec3 w = vor(vW.xz * 1.1 + vec2(sin(uTime * 0.25), cos(uTime * 0.2)) * 0.15); vec3 fl = mix(vec3(0.20, 0.05, 0.13), vec3(0.075, 0.022, 0.07), step(0.5, w.y)); float vein = 1.0 - smoothstep(0.02, 0.08, w.x); g = mix(g, mix(fl, vec3(0.2, 0.055, 0.11), vein), bl); glowC += vec3(0.25, 0.55, 0.04) * vein * bl * (0.05 + 0.05 * sin(uTime * 1.5 + vW.x * 0.7)); }
        if (vK.x > 0.02) { vec3 q = vor(vW.xz * 0.45 + vec2(uTime * 0.05, uTime * 0.03)); vec3 hz = mix(cHz, cHz * 1.6, step(0.5, q.y)); float se = 1.0 - smoothstep(0.02, 0.1, q.x); float k = smoothstep(0.35, 0.6, vK.x); g = mix(g, hz, k); glowC += cHz2 * se * k * 0.7; }
        diffuseColor.rgb = g;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += glowC;`).replace(`#include <opaque_fragment>`,`outgoingLight *= fogV;
#include <opaque_fragment>`)},t}(this.pal)),this.ground.receiveShadow=!0,this.scene.add(this.ground);for(let e of this.decor)e.dispose();let u=this.unitMat(1);this.decor=(e=>(r6[e]??r6.necropolis).map(e=>{let t=new l3(i6);return e(t),t.done()}))(this.map.world).map(e=>new C6(e,this.scene,u,this.outline,128));let d=new Set;for(let e of[...this.map.shards.map(e=>[e,2,1]),...this.map.wells.map(e=>[e,4,2]),...this.map.starts.map(e=>[e,4,3])])for(let t=-1;t<=e[2];t++)for(let n=-1;n<=e[1];n++)d.add(i(e[0].x+n,e[0].y+t));for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=i(t,r),a=Math.abs(Math.sin(e*12.9898)*43758.5453)%1,o=a*97.13%1,s=-1,c=1;if(n.wall[e]?(s=a<.5?0:1,c=.8+o*.45):n.walk[e]&&!n.ramp[e]&&a<.035&&!d.has(e)&&(s=2,c=.7+o*.7),s<0)continue;let l=this.decor[s],u=l.add();_6.compose($.set(t+.5,this.heightAt(t+.5,r+.5),r+.5),b6.setFromAxisAngle(g6.set(0,1,0),s===2?a*200:Math.floor(o*4)*1.5708),new Y(s===2?c:1,c,s===2?c:1)),l.parts.forEach((e,t)=>l.set(t,u,_6,this.neutral,1,0,1,1))}for(let e of this.decor)e.flush()}rebuildTerrain(){this.ter=ie(this.map),this.terrain()}unitMat(e){let t=l6(e);return this.mats.push(t),t}heightAt(e,t){let n=this.map.w,r=this.map.h;e=Math.max(0,Math.min(n-.001,e)),t=Math.max(0,Math.min(r-.001,t));let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=n+1,l=this.vh;return(l[a*c+i]*(1-o)+l[a*c+i+1]*o)*(1-s)+(l[(a+1)*c+i]*(1-o)+l[(a+1)*c+i+1]*o)*s}batch(e){let t=this.batches.get(e);if(!t){let n=this.g?.data.byId[e];t=new C6(a6(e,n?.look),this.scene,this.unitMat(n?.look.glow??1),this.outline),this.batches.set(e,t)}return t}static scale=1;slow=0;adapt(t){t>.2||document.hidden||(t>1/42?this.slow+=t:this.slow=Math.max(0,this.slow-t*1.5),this.slow>2.5&&e.scale>.55&&(e.scale=Math.max(.55,e.scale*.85),this.slow=0,this.resize()))}dropComposer(){if(this.composer){for(let e of this.composer.passes)e.dispose();this.composer.dispose(),this.composer=null}}resize(){let t=this.canvas.clientWidth||innerWidth,n=this.canvas.clientHeight||innerHeight;if(this.r.setPixelRatio(Math.min(devicePixelRatio,Ce?1.75:this.high===2?1.5:1)*e.scale),this.r.setSize(t,n,!1),this.cam.aspect=t/n,this.cam.updateProjectionMatrix(),this.dropComposer(),this.high>0){let r=new is(t,n,{type:cr,samples:e.scale<1?2:4});this.composer=new r3(this.r,r),this.composer.setPixelRatio(this.r.getPixelRatio()),this.composer.setSize(t,n),this.composer.addPass(new i3(this.scene,this.cam));let i=new o3(new J(t/2,n/2),.42,.5,.82),a=i.setSize.bind(i);i.setSize=(e,t)=>a(e/2,t/2),this.composer.addPass(i),this.composer.addPass(new c3)}}tickDone(){let e=this.g;for(let t of e.ents){let e=this.anims.get(t.id);e&&(e.px=e.x,e.py=e.y,e.x=t.x/o,e.y=t.y/o,Math.abs(e.x-e.px)+Math.abs(e.y-e.py)>3&&(e.px=e.x,e.py=e.y))}for(let t of e.events)this.event(t),this.onEvent?.(t);if(e.tick%5==0&&this.fog(),e.tick%100==0)for(let t of this.anims.keys())e.byId.has(t)||this.anims.delete(t)}fog(e=!1){let t=this.g,n=this.map.w*this.map.h;for(let r=0;r<n;r++)this.fogGoal[r*2]=!t||this.team<0||t.vis[this.team][r]?255:t.seen[this.team][r]?95:0,this.fogGoal[r*2+1]=t&&t.blight[r]&&(this.team<0||t.seen[this.team][r])?255:0,e&&(this.fogData[r*4]=this.fogGoal[r*2],this.fogData[r*4+1]=this.fogGoal[r*2+1]);e&&(this.fogTex.needsUpdate=!0)}anim(e){let t=this.anims.get(e.id);if(!t){let n=e.x/o,r=e.y/o;t={x:n,y:r,px:n,py:r,ang:Math.atan2(e.fx,e.fy),walk:Math.random()*6,atk:0,atkLen:.3,kind:`recoil`,flash:0,dead:0,seen:0},this.anims.set(e.id,t)}return t}inSight(e,t){return!this.g||this.team<0||this.g.vis[this.team][Math.floor(t/1024)*this.map.w+Math.floor(e/1024)]===1}pos(e,t,n=.5){let r=this.g.byId.get(e);if(!r)return!1;let i=r.x/o,a=r.y/o,s=this.g.flying(r);return t.set(i,this.heightAt(i,a)+(s?h6:n*(r.kind===`building`?2:1)),a),!0}weaponColor(e,t){return new X(e.race===`skarn`?0xa8f03c:e.race===`aelyth`?t===`arcane`?0x9d8bff:6279167:t===`blast`?0xff6a3a:0xffc060)}event(e){let t=this.g;switch(e.k){case`fire`:{let n=t.byId.get(e.id);if(!n||!this.inSight(n.x,n.y))return;let r=t.data.defs[n.def],i=r.weapons[e.wi],a=this.anim(n);if(!i)return;a.atkLen=.34/i.animSpeed,a.atk=a.atkLen,a.kind=i.anim;let s=this.weaponColor(r,i.type);if(!this.pos(e.id,$,.6))return;if($.x+=Math.sin(a.ang)*.5,$.z+=Math.cos(a.ang)*.5,i.delivery!==`melee`&&(this.spark($,s,3,2,.12,.05),this.light($,s,i.damage>3e3?14:6,.14)),(i.delivery===`instant`||i.delivery===`beam`)&&this.pos(e.target,g6,.5)&&this.beams.push({a:$.clone(),b:g6.clone(),c:s,life:i.delivery===`beam`?.28:.09,max:i.delivery===`beam`?.28:.09,w:i.delivery===`beam`?.09:.035+Math.min(.08,i.damage/6e4),zig:0}),i.delivery===`line`&&this.pos(e.target,g6,.3)){let e=i.range/o,t=g6.x-$.x,n=g6.z-$.z,r=Math.hypot(t,n)||1;for(let i=0;i<10;i++){let a=i/10*e,o=$.x+t/r*a,c=$.z+n/r*a;this.spark(g6.set(o,this.heightAt(o,c)+.3,c),s,2,1.4,.3,.09)}}break}case`chain`:{let t=new X(9419007);for(let n=0;n+3<e.pts.length;n+=2){if(!this.inSight(e.pts[n+2],e.pts[n+3]))continue;let r=t=>{let n=e.pts[t]/o,r=e.pts[t+1]/o;return new Y(n,this.heightAt(n,r)+.8,r)},i=r(n+2);this.beams.push({a:r(n),b:i,c:t,life:.22,max:.22,w:.06,zig:.35}),this.light(i,t,9,.2)}break}case`boom`:{if(!this.inSight(e.x,e.y))return;let t=e.x/o,n=e.y/o,r=new X(e.type===`venom`?0xa8f03c:e.type===`arcane`?0x9d8bff:0xff8a3a);$.set(t,this.heightAt(t,n)+.3,n),this.spark($,r,12,4,.45,.1),this.ring($,r,e.r/o,.35),this.light($,r,16,.25);break}case`hit`:{let n=t.byId.get(e.id),r=this.anims.get(e.id);n&&r&&r.flash<.2&&(r.flash=.5,this.high&&this.inSight(n.x,n.y)&&Math.random()<.5&&this.pos(e.id,$,.6)&&this.spark($,this.flat.set(n.shield>0?8378623:t.data.defs[n.def].race===`skarn`?0xb0406a:0xffc27a),2,2.2,.22,.05));break}case`die`:{if(e.owner<0||!this.inSight(e.x,e.y))return;let n=t.data.defs[e.def],r=e.x/o,i=e.y/o,a=n.kind===`building`||n.supply>=8;$.set(r,this.heightAt(r,i)+(n.fly?h6:.4),i);let s=new X(n.race===`skarn`?0xc0406a:n.race===`aelyth`?7329023:0xff8a3a);this.spark($,s,a?50:12,a?5:2.8,a?.9:.5,a?.16:.08),this.light($,s,a?40:10,a?.6:.25),a&&(this.ring($,s,2.6,.6),we.motion&&Math.hypot(r-this.cx,i-this.cz)<22&&(this.shake=Math.min(.5,this.shake+.3)));break}case`cast`:{if(!this.inSight(e.x,e.y))return;let n=e.x/o,r=e.y/o,i=t.data.ab[e.ref],a=new X({heal:8257456,repair:0xffc060,storm:9419007,nullpulse:4842751,stasis:0xb79bff,ensnare:0xd8ff6a,miasma:9429050,shroud:0xc0406a,judgement:0xffd27a,snipe:0xff5a4a,scan:0x9fe0ff}[e.ref]??0xffffff);if($.set(n,this.heightAt(n,r)+.5,r),e.ref===`heal`||e.ref===`repair`){this.spark($,a,3,1,.4,.06),this.pos(e.id,g6,.6)&&this.beams.push({a:g6.clone(),b:$.clone(),c:a,life:.2,max:.2,w:.03,zig:0});return}this.ring($,a,Math.max(.8,(i?.radius??0)/o),.6),this.light($,a,25,.5),this.spark($,a,16,3,.6,.09),(e.ref===`judgement`||e.ref===`snipe`)&&this.pos(e.id,g6,.7)&&this.beams.push({a:g6.clone(),b:$.clone(),c:a,life:.5,max:.5,w:e.ref===`snipe`?.06:.28,zig:0});break}case`board`:case`land`:{if(!this.inSight(e.x,e.y))return;let t=e.x/o,n=e.y/o,r=this.heightAt(t,n),i=new X(0x9fdcff);this.beams.push({a:new Y(t,r+h6-.3,n),b:new Y(t,r,n),c:i,life:.35,max:.35,w:.22,zig:0}),this.spark($.set(t,r+.2,n),i,6,1.6,.35,.07);break}case`born`:{let n=t.byId.get(e.id);n&&t.tick>5&&this.inSight(n.x,n.y)&&this.pos(e.id,$,.5)&&this.spark($,this.weaponColor(t.data.defs[n.def],``),6,1.4,.4,.06);break}case`built`:{let n=t.byId.get(e.id);n&&this.pos(e.id,$,.3)&&this.inSight(n.x,n.y)&&this.ring($,this.weaponColor(t.data.defs[n.def],``),2.4,.7)}}}spark(e,t,n,r,i,a){for(let o=0;o<n;o++){let n=this.pi;this.pi=(this.pi+1)%this.P;let o=Math.random()*6.283,s=Math.random();this.pPos[n*3]=e.x,this.pPos[n*3+1]=e.y,this.pPos[n*3+2]=e.z,this.pVel[n*3]=Math.cos(o)*r*s,this.pVel[n*3+1]=Math.random()*r,this.pVel[n*3+2]=Math.sin(o)*r*s,this.pCol[n*3]=t.r,this.pCol[n*3+1]=t.g,this.pCol[n*3+2]=t.b,this.pLife[n*2]=this.pLife[n*2+1]=i*(.6+Math.random()*.6),this.pSize[n]=a*(.7+Math.random()*.6)}}light(e,t,n,r,i=9){this.flashes.length<60&&this.flashes.push({x:e.x,y:e.y+.4,z:e.z,c:t.clone(),i:n*.6,life:r,max:r,r:i})}ring(e,t,n,r){let i=this.rings.find(e=>e.life<=0);if(!i){if(this.rings.length>40)return;i={m:new vd(new ih(.88,1,36).rotateX(-Math.PI/2),new ed({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})),life:0,max:1,r:1},this.rings.push(i),this.scene.add(i.m)}i.m.position.copy(e),i.m.material.color.copy(t),i.life=i.max=r,i.r=n,i.m.visible=!0}marker(e,t,n){this.ring($.set(e,this.heightAt(e,t)+.12,t),this.flat.set(n),.7,.4)}line(e,t,n,r,i){this.lines.push({a:new Y(e,this.heightAt(e,t)+.25,t),b:new Y(n,this.heightAt(n,r)+.25,r),c:i})}place(e,t,n,r,i,a,o){let s=this.batch(e),c=s.add(),l=o.atk??0,u=o.kind,d=o.t??this.time,f=0,p=0,m=0,h=0,g=o.s??1,_=Math.sin(l*Math.PI);l>0&&(u===`recoil`?f=-.1*_:u===`lunge`?(f=.32*_,m=.2*_):u===`slam`?(p=.22*_,m=-.25*_):u===`pulse`?g*=1+.13*_:u===`spin`?h=(1-l)*6.283:u===`slash`&&(m=.12*_));let v=o.moving?Math.abs(Math.sin((o.walk??0)*1))*.05:0;x6.set(m,i+h,0,`YXZ`),b6.setFromEuler(x6),$.set(t+Math.sin(i)*f,n+p+v,r+Math.cos(i)*f),_6.compose($,b6,g6.set(g,g*(o.sy??1),g));for(let e=0;e<s.parts.length;e++){let t=s.parts[e].p,n=0,r=0,i=0,f=0,p=0,m=o.walk??0;switch(t.anim){case`legA`:n=o.moving?Math.sin(m)*.5:0;break;case`legB`:n=o.moving?-Math.sin(m)*.5:0;break;case`arm`:l>0?u===`slash`?(r=(l-.5)*2.2*(l>0),n=-.5*_):u===`lunge`?(n=.6*_,p=.12*_):u===`slam`?n=-.9*_:u===`recoil`?p=-.08*_:u===`pulse`&&(f=.12*_):o.moving&&(n=Math.sin(m)*.12);break;case`gun`:l>0&&u!==`spin`&&(p=-.14*_);break;case`wingL`:i=Math.sin(d*9+c)*.45;break;case`wingR`:i=-Math.sin(d*9+c)*.45;break;case`spin`:r=d*1.3+c;break;case`float`:f=Math.sin(d*1.7+c)*.1,r=d*.5;break;case`tail`:n=Math.sin(d*3+c)*.16}if(n||r||i||f||p){let l=t.pivot;b6.setFromEuler(x6.set(n,r,i,`XYZ`)),v6.compose($.set(l[0],l[1]+f,l[2]+p),b6,S6),y6.makeTranslation(-l[0],-l[1],-l[2]),v6.multiply(y6),y6.multiplyMatrices(_6,v6),s.set(e,c,y6,a,o.a??1,o.flash??0,o.prog??1,o.glow??1)}else s.set(e,c,_6,a,o.a??1,o.flash??0,o.prog??1,o.glow??1)}}relook(e,t){this.batches.get(e)?.dispose(),this.batches.set(e,new C6(a6(e,t),this.scene,this.unitMat(t?.glow??1),this.outline))}prop(e,t,n,r,i,a={}){this.place(e,t,this.heightAt(t,n)+(a.lift??0),n,r,this.colors[i],a)}begin(){for(let e of this.batches.values())e.n=0}visible=[];entities(e){let t=this.g;this.flashes,this.visible=[];let n=this.zoom*1.05,r=this.zoom*.95,i=0;for(let a of t.ents){if(a.dead)continue;let s=a.x/o,c=a.y/o;if(Math.abs(s-this.cx)>n+3||Math.abs(c-this.cz)>r+4){let e=this.anims.get(a.id);e&&(e.x=s,e.y=c);continue}if(a.kind===`shards`||a.kind===`ichor`){if(this.team>=0&&!t.seen[this.team][t.cell(a)])continue;let e=a.kind===`shards`?.62+.45*(a.amount/t.data.r.shardNode):1;if(a.kind===`ichor`&&t.ents.length<3e3&&this.takenWells.has(a.id))continue;this.place(`_`+a.kind,s,this.heightAt(s,c),c,a.id%4*.12-.2,this.neutral,{s:e,glow:a.amount>0?1:.2}),i++<4&&this.high&&this.idle(s,1,c,a.kind===`shards`?4178175:0xb6f04a,a.kind===`shards`?1:2),this.visible.push({e:a,x:s,y:this.heightAt(s,c)+.5,z:c});continue}let l=this.team>=0&&t.players[a.owner].team===this.team;if(this.team>=0&&!l&&!t.visibleTo(this.team,a))continue;let u=t.data.defs[a.def],d=this.anim(a),f=d.px+(d.x-d.px)*this.alpha,p=d.py+(d.y-d.py)*this.alpha,m=this.colors[t.players[a.owner].color];d.atk>0&&(d.atk=Math.max(0,d.atk-e)),d.flash>0&&(d.flash=Math.max(0,d.flash-e*3));let h=d.atk>0?d.atk/d.atkLen:0;if(a.kind===`building`){let n=this.heightAt(f,p),r=t.D(a),o=a.done?1:.06+.94*(a.prog/r.time);if(d.ang=u.weapons.length&&a.done?Math.atan2(a.fx,a.fy):0,this.place(u.id,f,n,p,d.ang,m,{prog:u.race===`skarn`&&!a.done?1:o,s:u.race===`skarn`&&!a.done?.35+.65*o:1,flash:d.flash*.5,glow:a.done&&a.powered?1:.1,atk:h,kind:d.kind}),(a.addon||a.addonNext)&&this.place(`_addon`,f+1.55,n+.15,p+1.05,0,m,{prog:a.addon?1:1-a.addonT/t.data.r.addonTime,s:a.addon===`twin`?1.15:1}),a.larvae>0)for(let e=0;e<a.larvae;e++)this.place(`_egg`,f-1+e*.8,this.heightAt(f,p+2)+.02,p+1.85+Math.sin(this.time*2+e)*.06,Math.sin(this.time+e*2)*.5,m,{});for(let e=0;e<Math.min(6,u.race===`skarn`?a.prod.length:0);e++)this.place(`_egg`,f-1.5+e*.6,n,p+2.35,0,m,{s:1.4+.8*(a.prod[e].t/a.prod[e].total)});a.done&&a.powered&&this.high&&i++<7&&this.idle(f,n+1.6,p,u.race===`skarn`?0xa8f03c:u.race===`aelyth`?5556479:0xffa62e,3),a.hp*3<r.hp&&a.done&&Math.random()<e*8&&this.spark($.set(f+Math.random()*2-1,n+1,p+Math.random()-.5),this.flat.set(u.race===`skarn`?0xc0406a:u.race===`aelyth`?5556479:0xff6a2a),1,1.2,.8,.13),this.visible.push({e:a,x:f,y:n+1,z:p});continue}let g=Math.hypot(d.x-d.px,d.y-d.py),_=(g>.012&&!h?Math.atan2(d.x-d.px,d.y-d.py):Math.atan2(a.fx,a.fy))-d.ang;for(;_>Math.PI;)_-=6.2832;for(;_<-Math.PI;)_+=6.2832;d.ang+=_*Math.min(1,e*14),g>.004&&(d.walk+=e*6+g*9*e*20*.35);let v=t.hidden(a),y=this.heightAt(f,p)+(u.fly?h6+Math.sin(this.time*1.6+a.id)*.08:0)-(a.burrowed?.36:0);if(this.place(u.id,f,y,p,d.ang,a.stasis>t.tick?this.flat.set(0xb79bff):m,{a:v?.42:a.stasis>t.tick?.75:1,flash:d.flash+(a.stasis>t.tick?.35:0),prog:a.summon>t.tick?Math.max(.05,1-(a.summon-t.tick)/t.data.r.warpTime)*.7:1,walk:d.walk,moving:g>.004,atk:h,kind:d.kind,sy:a.burrowed?.55:1}),a.cargo){this.place(`_load_${u.race}_${a.cargoK}`,f,y,p,d.ang,m,{a:v?.42:1,walk:d.walk,moving:g>.004,s:u.look.scale});let t=a.cargoK===1?7332863:0xb6f04a;Math.random()<e*2&&this.spark($.set(f,y+.5,p),this.flat.set(t),1,.3,.4,.05)}a.psnT>t.tick&&Math.random()<e*5&&this.spark($.set(f,y+.6,p),this.flat.set(0xa8f03c),1,.6,.5,.06),a.stim>t.tick&&Math.random()<e*5&&this.spark($.set(f,y+.6,p),this.flat.set(0xff5a3a),1,.6,.3,.05),a.mineT&&Math.random()<e*5&&this.spark($.set(f+Math.sin(d.ang)*.5,y+.5,p+Math.cos(d.ang)*.5),this.flat.set(0x9feaff),1,1.2,.25,.05),this.visible.push({e:a,x:f,y:y+.45,z:p})}if(this.team>=0)for(let e of t.memory[this.team].values()){let i=t.byId.get(e.id);if(i&&!i.dead&&t.visibleTo(this.team,i))continue;let a=e.x/o,s=e.y/o;Math.abs(a-this.cx)>n+3||Math.abs(s-this.cz)>r+4||this.place(t.data.defs[e.def].id,a,this.heightAt(a,s),s,0,this.colors[t.players[e.owner].color],{glow:.2})}}idles=[];takenWells=new Set;idle(e,t,n,r,i){this.idles.push({x:e,y:t,z:n,c:r,i})}setGhost(e,t,n,r){if(this.ghostId!==e&&(this.ghost&&this.scene.remove(this.ghost),this.ghost=null,this.ghostId=e,e)){let t=new ed({transparent:!0,opacity:.45,depthWrite:!1});this.ghost=new uc;for(let n of a6(e,this.g?.data.byId[e]?.look))this.ghost.add(new vd(n.geo,t));let n=this.g?.data.byId[e];if(n&&n.w){let e=new vd(new rh(n.w,n.h).rotateX(-Math.PI/2),t);if(e.position.y=.06,this.ghost.add(e),n.power){let e=new vd(new ih(n.power/o-.08,n.power/o,60).rotateX(-Math.PI/2),t);e.position.y=.1,this.ghost.add(e)}}this.scene.add(this.ghost)}this.ghost&&(this.ghost.position.set(t,this.heightAt(t,n),n),this.ghost.children[0].material.color.set(r?7339968:0xff4d5e))}frame(e,t,n=!1){if(e=Math.min(.1,e),this.time+=e,this.alpha=t,o6.uTime.value=this.time,o6.uFog.value=this.fogTex,o6.uMap.value.set(this.map.w,this.map.h),o6.uFogOn.value=this.team<0?0:1,n||this.begin(),this.idles=[],this.g){this.takenWells.clear();for(let e of this.g.ents)e.well&&(this.team<0||this.g.visibleTo(this.team,e))&&this.takenWells.add(e.well);let t=!1,n=this.fogData,r=this.fogGoal,i=Math.max(4,Math.round(e*700));for(let e=0,a=this.map.w*this.map.h;e<a;e++)for(let a=0;a<2;a++){let o=n[e*4+a],s=r[e*2+a];o!==s&&(n[e*4+a]=o<s?Math.min(s,o+i):Math.max(s,o-i),t=!0)}t&&(this.fogTex.needsUpdate=!0),this.entities(e),this.projectiles(),this.zones(e)}for(let e of this.batches.values())e.flush();this.rays(e),this.particles(e),this.lights(e);for(let t of this.rings)if(t.life>0){t.life-=e;let n=1-Math.max(0,t.life/t.max),r=t.r*(.3+.7*n);t.m.scale.set(r,1,r),t.m.material.opacity=1-n,t.life<=0&&(t.m.visible=!1)}this.rings2(),this.camera(e),this.adapt(e),this.composer?this.composer.render(e):this.r.render(this.scene,this.cam)}rings2(){let e=0;if(this.g)for(let t of this.visible){let n=this.selected.has(t.e.id);if(!n&&t.e.id!==this.hover||e>=420)continue;let r=t.e.def>=0?this.g.data.defs[t.e.def]:null,i=r?r.kind===`building`?Math.max(r.w,r.h)*.62:r.radius/o*1.25+.1:1.2,a=t.e.owner>=0&&this.team>=0&&this.g.players[t.e.owner].team===this.team;_6.makeScale(i,1,i).setPosition(t.x,this.heightAt(t.x,t.z)+.07,t.z),this.sel.setMatrixAt(e,_6),this.sel.setColorAt(e,this.flat.set(t.e.owner<0?0xe9e1cf:a?8257440:0xff4d5e).multiplyScalar(n?1:.5)),e++}this.sel.count=e,this.sel.visible=e>0,this.sel.instanceMatrix.needsUpdate=!0,this.sel.instanceColor&&(this.sel.instanceColor.needsUpdate=!0)}projectiles(){let e=this.g;for(let t of e.projs){if(!this.inSight(t.x,t.y))continue;let n=e.data.defs[t.def],r=t.x/o,i=t.y/o,a=e.byId.get(t.target),s=a&&e.flying(a)||n.fly,c=this.heightAt(r,i)+(s?h6*.9:.55),l=t.tx-t.x,u=t.ty-t.y,d=Math.hypot(l,u)||1,f=this.weaponColor(n,n.weapons[t.wi]?.type??``),p=this.alpha*t.speed/o,m=r+l/d*p,h=i+u/d*p;this.beams.push({a:new Y(m-l/d*.45,c,h-u/d*.45),b:new Y(m,c,h),c:f,life:0,max:0,w:.075,zig:0}),this.idles.length<20&&this.idles.push({x:m,y:c,z:h,c:f.getHex(),i:5})}}zones(e){let t=this.g;for(;this.zoneM.length<t.zones.length;){let e=new vd(new Sf(1,40).rotateX(-Math.PI/2),new ed({transparent:!0,opacity:.25,depthWrite:!1}));this.zoneM.push(e),this.scene.add(e)}this.zoneM.forEach((n,r)=>{let i=t.zones[r];if(!i||i.k!==`scan`&&!this.inSight(i.x,i.y)||i.k===`scan`&&this.team>=0&&t.players[i.owner].team!==this.team){n.visible=!1;return}let a={miasma:8376362,storm:8366335,shroud:9054810,scan:0x9fe0ff}[i.k],s=i.x/o,c=i.y/o,l=i.r/o;n.visible=!0,n.position.set(s,this.heightAt(s,c)+.12,c),n.scale.set(l,1,l),n.material.color.set(a),n.material.opacity=i.k===`shroud`?.45:.2;let u=()=>{let e=Math.random()*6.283,t=Math.sqrt(Math.random())*l;return new Y(s+Math.cos(e)*t,this.heightAt(s,c)+.2,c+Math.sin(e)*t)};if(Math.random()<e*40&&this.spark(u(),this.flat.set(a),1,.8,1,i.k===`shroud`?.3:.13),i.k===`storm`&&Math.random()<e*16){let e=u(),t=new X(0x9fc0ff);this.beams.push({a:e.clone().add(new Y(.5,5,0)),b:e,c:t,life:.15,max:.15,w:.07,zig:.6}),this.light(e,t,22,.18)}})}rays(e){let t=0,n=this.beamPos,r=this.beamCol,i=this.cam.position,a=(e,a,o,s,c,l)=>{if(t>=899)return;$.subVectors(a,e),g6.subVectors(i,e).cross($).normalize().multiplyScalar(o);let u=t++*18,d=[e.x-g6.x,e.y-g6.y,e.z-g6.z,e.x+g6.x,e.y+g6.y,e.z+g6.z,a.x+g6.x,a.y+g6.y,a.z+g6.z,e.x-g6.x,e.y-g6.y,e.z-g6.z,a.x+g6.x,a.y+g6.y,a.z+g6.z,a.x-g6.x,a.y-g6.y,a.z-g6.z];n.set(d,u);for(let e=0;e<18;e+=3)r[u+e]=s,r[u+e+1]=c,r[u+e+2]=l},o=new Y,s=new Y;for(let t of this.beams){let n=2.2*(t.max?Math.max(0,t.life/t.max):1);if(t.zig){o.copy(t.a);for(let e=1;e<=6;e++)s.lerpVectors(t.a,t.b,e/6),e<6&&(s.x+=(Math.random()-.5)*t.zig,s.y+=(Math.random()-.5)*t.zig,s.z+=(Math.random()-.5)*t.zig),a(o,s,t.w,t.c.r*n,t.c.g*n,t.c.b*n),o.copy(s)}else a(t.a,t.b,t.w,t.c.r*n,t.c.g*n,t.c.b*n),t.w>.05&&a(t.a,t.b,t.w*.35,n,n,n);t.life-=e}this.beams=this.beams.filter(e=>e.life>0);for(let e of this.lines)this.flat.set(e.c),a(e.a,e.b,.035,this.flat.r,this.flat.g,this.flat.b);this.lines=[],this.beamGeo.setDrawRange(0,t*6),this.beamGeo.attributes.position.needsUpdate=!0,this.beamGeo.attributes.color.needsUpdate=!0}particles(e){for(let t=0;t<this.P;t++){let n=this.pLife[t*2];if(n<=0)continue;let r=n-e;if(this.pLife[t*2]=r,r<=0)this.pPos[t*3+1]=-99,this.pSize[t]=0;else{this.pVel[t*3+1]-=4*e;for(let n=0;n<3;n++)this.pPos[t*3+n]+=this.pVel[t*3+n]*e;r<.2&&(this.pSize[t]*=1-e*5)}}for(let e of[`position`,`color`,`size`])this.pGeo.attributes[e].needsUpdate=!0;let t=this.weather.geometry.attributes.position,n=t.array;for(let t=0;t<n.length;t+=3){n[t+1]-=this.wVel*e*(.7+t%7*.08),n[t]+=e*(this.wVel>5?1.5:Math.sin(this.time*.5+t)*.4),n[t+1]<-1&&(n[t+1]+=19),n[t+1]>18&&(n[t+1]-=18);let r=this.cx-30,i=this.cz-25;n[t]=r+((n[t]-r)%60+60)%60,n[t+2]=i+((n[t+2]-i)%50+50)%50}t.needsUpdate=!0}lights(e){let t=[];for(let n of this.flashes)n.life-=e,n.life>0&&t.push({...n,i:n.i*(n.life/n.max)});this.flashes=this.flashes.filter(e=>e.life>0);for(let e of this.idles)t.push({...e,r:7});let n=e=>e.i/(1+((e.x-this.cx)**2+(e.z-this.cz)**2)/150);t.sort((e,t)=>n(t)-n(e)),this.pool.forEach((e,n)=>{let r=t[n];r?(e.position.set(r.x,r.y,r.z),typeof r.c==`number`?e.color.set(r.c):e.color.copy(r.c),e.intensity=r.i*1.6,e.distance=r.r):e.intensity=0})}free=null;freeAt=new Y;setCamera(e,t){this.free=e,this.freeAt.copy(t),this.cx=t.x,this.cz=t.z}camera(e){if(this.free)this.cam.position.copy(this.free),this.cam.lookAt(this.freeAt);else{this.cx=Math.max(4,Math.min(this.map.w-4,this.cx)),this.cz=Math.max(4,Math.min(this.map.h-2,this.cz));let t=this.heightAt(this.cx,this.cz)*.7;this.cam.position.set(this.cx,t+this.zoom*.79,this.cz+this.zoom*.62),this.cam.lookAt(this.cx,t,this.cz),this.shake>0&&(this.shake=Math.max(0,this.shake-e),this.cam.position.x+=(Math.random()-.5)*this.shake*.4,this.cam.position.y+=(Math.random()-.5)*this.shake*.4)}this.cam.updateMatrixWorld();let t=Math.round(this.cx),n=Math.round(this.cz);this.sun.position.set(t+14,34,n+10),this.sun.target.position.set(t,0,n)}ray=new x_;toGround(e,t){let n=this.canvas.getBoundingClientRect();this.ray.setFromCamera(new J((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.cam);let r=this.ray.ray.origin,i=this.ray.ray.direction,a=0,o=0,s=0;for(let e=0;e<6;e++){let e=(a-r.y)/i.y;o=r.x+i.x*e,s=r.z+i.z*e,a=this.heightAt(o,s)}return{x:Math.max(0,Math.min(this.map.w-.01,o)),z:Math.max(0,Math.min(this.map.h-.01,s))}}screen(e,t,n){$.set(e,t,n).project(this.cam);let r=this.canvas.getBoundingClientRect();return{x:r.left+($.x+1)/2*r.width,y:r.top+(1-$.y)/2*r.height}}pick(e,t){let n=null,r=1/0,i=this.toGround(e,t);for(let a of this.visible){let s=a.e.def>=0?this.g.data.defs[a.e.def]:null;if(a.e.kind!==`unit`){let e=s?s.w:a.e.kind===`shards`?2:4,t=s?s.h:a.e.kind===`shards`?1:2;i.x>=a.x-e/2-.2&&i.x<=a.x+e/2+.2&&i.z>=a.z-t/2-.9&&i.z<=a.z+t/2+.2&&r>900&&(r=900,n=a.e);continue}let c=this.screen(a.x,a.y,a.z),l=Math.max(15,s.radius/o*900/this.zoom*1.3),u=Math.hypot(c.x-e,c.y-t);u<l&&u<r&&(r=u,n=a.e)}return n}dispose(){for(let e of this.batches.values())e.dispose();for(let e of this.decor)e.dispose();this.dropComposer(),p6(),this.scene.traverse(e=>{e.geometry?.dispose?.()});for(let e of this.mats)e.dispose();this.fogTex.dispose(),this.r.dispose(),this.r.forceContextLoss()}};function T6(e,t=96){let n=document.createElement(`canvas`);n.width=n.height=t;let r=new x4({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});r.setSize(t,t,!1),r.toneMapping=4,r.toneMappingExposure=1.3;let i={},a=o6.uFogOn.value,o=o6.uFog.value,s=new bd(new Uint8Array([255,0,0,255]),1,1);s.needsUpdate=!0,o6.uFog.value=s,o6.uFogOn.value=0;let c=l6(1),l=u6(.03),u=new X(Te[0]);for(let{id:t,look:a}of e){let e=new vc;e.add(new pg(0x9a98e8,2760776,2));let o=new r_(0xfff0dd,3);o.position.set(2,4,3),e.add(o);let s=new r_(0xff5fae,1.4);s.position.set(-3,1,-2),e.add(s);let d=new uc;e.add(d);let f=new C6(a6(t,a),d,c,l,1,!1);f.add();let p=new ol;f.parts.forEach((e,t)=>{f.set(t,0,new ss,u,1,0,1,1),e.p.geo.computeBoundingBox(),p.union(e.p.geo.boundingBox)}),f.flush();let m=p.getCenter(new Y),h=p.getSize(new Y).length()/2,g=new Tg(28,1,.1,100);g.position.set(m.x+h*1.9,m.y+h*1.9,m.z+h*3),g.lookAt(m),r.render(e,g),i[t]=n.toDataURL(),f.dispose()}return o6.uFogOn.value=a,o6.uFog.value=o,c.dispose(),l.dispose(),p6(),r.dispose(),r.forceContextLoss(),i}var E6=class{g;view;hud;o;root;log=[];speed=1;paused=!1;dead=!1;ended=!1;lastError=``;q=[];turns=[];half=0;acc=0;last=performance.now();raf=0;fps=60;ri=0;constructor(e){this.o=e,this.root=H(`div.match`),document.getElementById(`app`).append(this.root),this.g=new vn(e.setup,e.balance),this.stage(),pt(e.me>=0?this.g.players[e.me].race:`menu`),addEventListener(`resize`,this.size),e.net&&(e.net.on=e=>this.net(e)),e.hook?.(this),this.loop()}stage(){let e=this.o,t=H(`canvas.world`);this.root.prepend(t),this.view=new w6(t,e.setup.map,this.g,e.me>=0?this.g.players[e.me].team:-1),this.hud=new Tt(this.root,this.g,this.view,e.me,{send:e=>this.send(e),menu:()=>e.onMenu(this),chat:e.net?t=>e.net.send({t:`chat`,text:t}):void 0},e.art),this.view.onEvent=e=>this.hud.event(e),this.root.addEventListener(`webglcontextlost`,this.gone,!0)}gone=e=>{if(e.stopImmediatePropagation(),this.dead||this.lost)return;this.lost=!0,we.quality=`low`,R();let t=!this.o.net&&!this.paused;t&&(this.paused=!0),this.hud.toast(`The graphics driver reset. Rebuilding the picture.`,!0),setTimeout(()=>{if(this.dead)return;let{cx:e,cz:n,zoom:r,team:i}=this.view;try{this.hud.dispose(),this.view.canvas.remove(),this.view.dispose()}catch{}try{this.stage()}catch(e){console.error(e),this.dead=!0,this.root.replaceChildren(H(`div.screen`,null,H(`h2`,null,`The picture could not be restored`),H(`p`,null,`The graphics driver stopped responding and the browser has paused 3D for this page. Press F5 to start again. If that does not help, close the browser completely and reopen it.`),H(`p.quiet`,null,`Graphics are now set to Low. This match cannot be continued.`)));return}Object.assign(this.view,{cx:e,cz:n,zoom:r,team:i}),this.lost=!1,t&&(this.paused=!1),this.last=performance.now(),this.hud.toast(`The graphics driver reset. Graphics are now set to Low.`,!0)},2500)};lost=!1;size=()=>{this.view.resize(),this.hud.resize()};send(e){this.o.replay||this.g.over||(this.o.net?this.o.net.send({t:`cmd`,c:e}):this.q.push(e))}net(e){if(e.t===`turn`){if(this.turns.push(e.c),document.hidden||this.turns.length>20)for(;this.turns.length>2;)this.turn()}else e.t===`chat`?(this.hud.toast(e.from?`${e.from}: ${e.text}`:e.text),ut(`click`)):e.t===`pause`?(this.paused=e.on,this.hud.toast(e.on?`${e.by} paused the match`:`${e.by} resumed the match`),this.root.classList.toggle(`paused`,e.on)):e.t===`desync`?this.hud.toast(`This match has gone out of sync between players. Results may differ.`,!0):e.t===`closed`&&this.hud.toast(`Lost the connection to the server.`,!0)}turn(){this.half&&=(this.tick([]),0);let e=this.turns.shift();e&&(this.tick(e),this.tick([]))}tick(e){let t=this.g;if(t.over)return;if(e.length&&this.log.push([t.tick,e]),t.step(e),this.view.tickDone(),this.o.perTick?.(this),this.o.net&&t.tick%100==0&&this.o.net.send({t:`hash`,tick:t.tick,h:t.hash()}),this.o.replay){t.over&&this.endReplay();return}let n=this.o.me>=0&&t.players[this.o.me].out;t.over&&!this.ended?(this.ended=!0,this.store(),this.announce()):n&&!this.knocked&&!t.over&&(this.knocked=!0,this.announce())}knocked=!1;announce(){setTimeout(()=>{this.dead||this.o.onEnd(this)},1600)}endReplay(){this.ended||(this.ended=!0,this.lastError=((e,t)=>e.tick===t.ticks&&e.hash()===t.hash)(this.g,this.o.replay)?``:`This replay did not match the original match.`,this.announce())}store(){if(this.o.replay||this.stored||this.g.tick<600)return;this.stored=!0;let e=this.o.setup,t=e.players.map(e=>e.name).join(` vs `);(function(e){let t=[e,...on()].slice(0,10);for(;t.length;)try{localStorage.setItem(an,JSON.stringify(t));return}catch{t=t.slice(0,-1)}})({v:5,name:e.mission?`Campaign: ${Ct[e.mission]?.title??e.map.name}`:`${t} on ${e.map.name}`,date:new Date().toISOString(),setup:e,balance:JSON.stringify(this.o.balance)===JSON.stringify(b)?null:this.o.balance,log:this.log,ticks:this.g.tick,hash:this.g.hash()})}stored=!1;loop=()=>{if(this.dead)return;this.raf=requestAnimationFrame(this.loop);let e=performance.now(),t=Math.min(.25,(e-this.last)/1e3);this.last=e,this.fps+=(1/Math.max(.001,t)-this.fps)*.05;try{if(this.o.net){let e=this.turns.length*2-this.half;for(this.acc+=t*(e>12?4:e>6?1.6:e>3?1.1:e<1?.9:1);this.acc>=.05;){if(this.half===0&&!this.turns.length){this.acc=.05;break}this.half===0?(this.tick(this.turns.shift()),this.half=1):(this.tick([]),this.half=0),this.acc-=.05}}else if(!this.paused){this.acc+=t*this.speed;let e=0;for(;this.acc>=.05&&e++<16;){this.acc-=.05;let e=this.q;this.q=[];let t=this.o.replay;if(t){for(e=[];this.ri<t.log.length&&t.log[this.ri][0]===this.g.tick;)e.push(...t.log[this.ri++][1]);if(this.g.tick>=t.ticks){this.endReplay(),this.paused=!0;break}}this.tick(e)}e>16&&(this.acc=0)}this.lost||this.view.frame(t,this.paused?1:Math.min(1,this.acc/.05)),this.hud.frame(t)}catch(e){this.lastError=String(e?.stack??e),console.error(e),cancelAnimationFrame(this.raf),this.dead=!0,this.hud.toast(`The match hit an error and stopped. Open the menu to leave.`,!0)}};setPaused(e){this.o.net?this.o.net.send({t:`pause`}):this.paused=e}dispose(){this.dead=!0,cancelAnimationFrame(this.raf),removeEventListener(`resize`,this.size),this.hud.dispose(),this.view.dispose(),this.root.remove(),this.o.net&&(this.o.net.send({t:`leave`}),this.o.net.close()),pt(`menu`)}},eb=`modulepreload`,tb={},nb={},rb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ib=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return rb(tb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?nb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:eb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete nb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(nb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ab=document.getElementById(`app`),ob={},sb=b,cb=null,lb=window,ub=e=>{fb();for(let e of[...ab.children])e.classList.contains(`match`)||e.remove();return ab.append(e),e},db=null,fb=()=>{db?.remove(),db=null,cb&&(cb.hud.blocked=!1)},pb=(...e)=>(fb(),db=H(`div.modal`,{role:`dialog`,"aria-modal":`true`},H(`div.pane`,null,...e)),ab.append(db),cb&&(cb.hud.blocked=!0),db.querySelector(`button`)?.focus({preventScroll:!0}),db),mb=(e,t,n=``)=>H(`button.btn`+n,{onclick:()=>{ut(`click`),t()}},e),hb=(e,t=r8)=>H(`header`,null,H(`h2`,null,e),mb(`Back`,t));async function gb(e,t){throw Error(`This web version has no server.`)}var _b=`umbral.maps`,vb=()=>{try{return JSON.parse(localStorage.getItem(_b)??`[]`)}catch{return[]}},yb=e=>localStorage.setItem(_b,JSON.stringify(e)),bb=[],xb=async()=>{try{bb=(await gb(`/api/maps`)).map(e=>e.map)}catch{bb=[]}for(let e of vb())bb.some(t=>t.name===e.name)||bb.push(e)};async function Sb(){try{sb=xe(await gb(`/api/balance`),b).balance}catch{sb=b}}var Cb=e=>{ob=T6([...e.defs.map(e=>({id:e.id,look:e.look}))])};function wb(e){Tb(),ub(H(`div.screen.load`,null,`Raising the battlefield`)),setTimeout(()=>{try{cb=new E6({...e,art:ob,onEnd:t=>e.finish?e.finish(t):n8(t,e),onMenu:()=>e8(e)})}catch(e){console.error(e),ab.querySelectorAll(`.match`).forEach(e=>e.remove()),ub(H(`div.screen`,null,hb(`The match could not start`),H(`p`,null,`Your browser may have 3D graphics (WebGL 2) turned off. Turn on hardware acceleration in its settings, then try again.`),H(`p.quiet`,null,String(e))));return}lb.session=cb,ab.querySelector(`.load`)?.remove(),e.replay&&function(e){let t=H(`div.rec`,null,...[0,1,2,4,8].map(n=>H(`button.btn.sm`+(n===1?`.go`:``),{onclick:r=>{e.paused=n===0,n&&(e.speed=n),t.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`go`,e===r.currentTarget))}},n?`${n}x`:`Pause`)),H(`select`,{"aria-label":`Point of view`,onchange:t=>{e.view.team=+t.target.value}},H(`option`,{value:`-1`},`See everything`),...e.g.players.map(e=>H(`option`,{value:String(e.team)},`${e.name}'s view`))));e.hud.el.append(t)}(cb)},40)}function Tb(){cb?.dispose(),cb=null,lb.session=null}var Eb=e=>{cb?.store(),fb(),Tb(),(e.exit??r8)()};function e8(e){let t=cb;t&&(db?(fb(),e.net||t.setPaused(!1)):(e.net||t.setPaused(!0),pb(H(`h2`,null,e.net?`Menu`:`Paused`),mb(`Resume`,()=>{fb(),e.net||t.setPaused(!1)},`.go`),e.net&&e.me>=0?mb(t.paused?`Resume for everyone`:`Pause for everyone`,()=>{t.setPaused(!0),fb()}):null,mb(`Settings`,()=>{pb(H(`h2`,null,`Settings`),i8(!0),mb(`Done`,()=>t8(e)))}),mb(`Controls`,()=>pb(H(`h2`,null,`Controls`),a8(),mb(`Done`,()=>t8(e)))),e.again?mb(`Restart`,()=>{fb(),e.again()}):null,mb(e.replay?`Stop watching`:`Leave match`,()=>{t.store(),Eb(e)}))))}var t8=e=>{fb(),e8(e)};function n8(e,t){let n=e.g,r=t.me>=0?n.players[t.me]:null,i=r&&n.over&&n.winner===r.team;if(t.replay){pb(H(`h2`,null,`End of replay`),e.lastError?H(`p.need`,null,e.lastError):null,mb(`Watch again`,()=>{fb(),wb(t)},`.go`),mb(`Back to replays`,()=>Eb(t)));return}!n.over&&r&&n.players.some(e=>e.team===r.team&&!e.out)&&e.hud.toast(`Your allies are still fighting`),ut(i?`win`:`lose`);let a=e=>Math.max(1,...n.players.flatMap(t=>t.graph.map(t=>t[e]))),o=(e,t)=>{let r=a(e);return H(`div`,null,H(`h4`,null,t),H(`div`,{html:`<svg class="graph" viewBox="0 0 760 150" preserveAspectRatio="none" role="img" aria-label="${t} over time">${n.players.map(t=>`<polyline fill="none" stroke="${B(Te[t.color])}" stroke-width="3" vector-effect="non-scaling-stroke" points="${t.graph.map((n,i)=>`${(i/Math.max(1,t.graph.length-1)*760).toFixed(1)},${(144-n[e]/r*136).toFixed(1)}`).join(` `)}"/>`).join(``)}</svg>`}))},s=H(`table`,null,H(`tr`,null,...[`Player`,`Race`,`Gathered`,`Units made`,`Units lost`,`Damage dealt in cost`].map(e=>H(`th`,null,e))),...n.players.map(e=>H(`tr`,null,H(`td`,{style:`color:${B(Te[e.color])};font-weight:700`},e.name+(n.over&&e.team===n.winner?` (winner)`:``)),H(`td`,null,x[e.race].name),...[e.gathered,e.made,e.lost,e.killed].map(e=>H(`td`,null,e.toLocaleString())))));pb(H(`h2`,null,r?i?`Victory`:n.over?`Defeat`:`You have been eliminated`:`Match over`),H(`p.quiet`,null,`${t.setup.map.name}, ${gt(n.tick/20)}`),s,o(1,`Supply`),o(0,`Resources gathered`),H(`div.actions`,null,t.again?mb(`Play again`,()=>{fb(),t.again()},`.go`):null,n.over?null:mb(`Keep watching`,fb),mb(t.net?`Back to lobby`:`Main menu`,()=>Eb(t))))}function r8(){Tb(),pt(`menu`);let e=(e,t,n=``)=>H(`button`+n,{onclick:()=>{ut(`click`),t()}},e);ub(H(`div.screen.title`,null,H(`div`,null,H(`h1`,{html:`Umbral<br>Dominion`}),H(`nav`,null,e(`Campaign`,async()=>(await ib(async()=>{let{campaign:e}=await import(`./campaign-BUXotZk4.js`);return{campaign:e}},[],import.meta.url)).campaign()),e(`Skirmish`,f8),null,e(`Tutorial`,async()=>(await ib(async()=>{let{tutorial:e}=await import(`./tutorial-BScfuo86.js`);return{tutorial:e}},[],import.meta.url)).tutorial()),e(`Replays`,m8),e(`The three races`,o8),e(`Map editor`,async()=>(await ib(async()=>{let{editor:e}=await import(`./editor-Ow1lPJ76.js`);return{editor:e}},[],import.meta.url)).editor(),`.lesser`),null,e(`Settings`,()=>ub(H(`div.screen`,null,hb(`Settings`),i8())),`.lesser`),e(`Watch the intro`,async()=>(await ib(async()=>{let{intro:e}=await import(`./intro-DULRTGTr.js`);return{intro:e}},[],import.meta.url)).intro(r8),`.lesser`))),H(`div`,{html:function(){let e=[70,150,250,350,440,500],t=[[`#ffb13d`,`#e0752a`,`#8a3a1e`,`#5b5f86`,`#ffd894`],[`#a8f03c`,`#5f9a2c`,`#7a2f6a`,`#b0406a`,`#d7ff8c`],[`#54c8ff`,`#2f6fd6`,`#3a3a9a`,`#e9e4d6`,`#a9e6ff`]],n=[6,12,24,24,48],r=[],i=7,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=(e,t)=>`${(500+Math.cos(t)*e).toFixed(1)} ${(500+Math.sin(t)*e).toFixed(1)}`;for(let i=0;i<5;i++)for(let s=0;s<n[i];s++){let c=s/n[i]*Math.PI*2-Math.PI/2,l=(s+1)/n[i]*Math.PI*2-Math.PI/2,u=(c+l)/2,d=t[Math.floor(s/n[i]*3)],f=d[Math.floor(a()*5)],p=a()<.22,m=e[i],h=e[i+1],g=i===1||i===3?`M${o(m,c)}L${o((m+h)/2,c)}L${o(h+14,u)}L${o((m+h)/2,l)}L${o(m,l)}Z`:`M${o(m,c)}L${o(h,c)}A${h} ${h} 0 0 1 ${o(h,l)}L${o(m,l)}Z`;(i===1||i===3)&&r.push(`<path d="M${o((m+h)/2,c)}L${o(h,c)}L${o(h+14,u)}Z M${o((m+h)/2,l)}L${o(h,l)}L${o(h+14,u)}Z" fill="${d[2]}"/>`),r.push(`<path d="${g}" fill="${f}"${p?` class="lit" style="animation-delay:${(-a()*7).toFixed(1)}s"`:``} opacity="${(.62+a()*.38).toFixed(2)}"/>`)}return`<svg class="rose" viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="498" fill="#07040f"/>${r.join(``)}<path d="M500 430L561 465V535L500 570L439 535V465Z" fill="#ece3cf"/><path d="M500 430V500L561 535M500 500L439 535" fill="none"/></svg>`}(),style:`justify-self:end`}),H(`p.foot`,null,`Balance version ${sb.version}: ${sb.name}. Web build b8930f3`)))}function i8(e=!1){let t=(e,t,n=0)=>H(`label.f`,null,t,H(`input`,{type:`range`,min:String(n),max:`100`,value:String(we[e]),oninput:t=>{we[e]=+t.target.value,R(),ct()}})),n=(e,t)=>H(`label.check`,null,H(`input`,{type:`checkbox`,checked:we[e],onchange:t=>{we[e]=t.target.checked,R()}}),t),r=(e,t,n)=>H(`label.f`,null,t,H(`select`,{onchange:t=>{we[e]=t.target.value,R()}},...n.map(([t,n])=>H(`option`,{value:t,selected:we[e]===t},n))));return H(`div.form`,null,H(`label.f`,null,`Your name`,H(`input`,{type:`text`,maxLength:20,value:we.name,oninput:e=>{we.name=e.target.value.trim()||`Commander`,R()}})),t(`music`,`Music volume`),t(`sound`,`Effects volume`),t(`scroll`,`Scroll speed`,10),n(`edge`,`Scroll when the pointer touches the screen edge`),r(`bars`,`Health bars`,[[`damaged`,`When damaged or selected`],[`always`,`Always`],[`selected`,`Only when selected`]]),r(`quality`,e?`Graphics (applies to the next match)`:`Graphics`,[[`low`,`Low: fastest`],[`medium`,`Medium: glow and shadows`],[`high`,`High: more lights, sharper`]]),n(`miners`,`Miner counts on crystals and ichor wells`),n(`motion`,`Weather and screen shake`),n(`intro`,`Play the intro at launch`))}var a8=()=>H(`table`,{html:[...Se?[[`Tap`,`Select. With units selected, tap to move, attack or gather.`],[`Drag`,`Scroll. Pinch with two fingers to zoom.`],[`Hold, then drag`,`Select everything in a box`]]:[],[`Left click or drag`,`Select. Double-click takes all of one type.`],[`Right click`,`Move, attack, gather, repair or set a rally point`],[`Q to V keys`,`Command grid, matched by position`],[`Ctrl + number`,`Make a control group. The number recalls it; twice jumps to it.`],[`Shift`,`Queue orders, place several, train five`],[`Tab`,`Switch between unit types in a selection`],[`Arrows or screen edge`,`Scroll. Wheel zooms.`],[`Space`,`Jump to the last alert`],[`F1`,`Next idle worker`],[`Esc`,`Cancel, or open this menu`]].map(([e,t])=>`<tr><td><b>${e}</b></td><td style="text-align:left">${t}</td></tr>`).join(``)});function o8(){let e=`covenant`,t=H(`div`),n=()=>{let n=x[e];t.textContent=``,t.dataset.race=e;let r=e=>H(`div.row`,null,H(`img`,{src:ob[e.id],alt:``,width:72,height:72}),H(`div`,null,H(`h3`,null,e.name),H(`p`,null,e.desc),H(`p.quiet`,null,`${e.shards} shards${e.ichor?`, ${e.ichor} ichor`:``}, ${e.time} s. ${e.hp}${e.shield?` + ${e.shield} shield`:``} health.${e.requires.length?` Needs ${e.requires.map(e=>sb.defs.find(t=>t.id===e).name).join(` and `)}.`:``}`))),i=sb.defs.filter(t=>t.race===e&&!t.modeOf);t.append(H(`div.raceNote`,{style:`margin:18px 0`},H(`img`,{src:ob[n.main],alt:``}),H(`div`,null,H(`h3`,null,n.name),H(`p`,null,n.tagline),H(`p.quiet`,{style:`max-width:70ch`},n.lore))),H(`div`,{style:`display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:26px`},H(`div.list`,null,H(`h3`,null,`Units`),...i.filter(e=>e.kind===`unit`).map(r)),H(`div.list`,null,H(`h3`,null,`Structures`),...i.filter(e=>e.kind===`building`).map(r))))},r=H(`div.actions`,{style:`margin-top:0`},...Object.keys(x).map(t=>mb(x[t].name,()=>{e=t,n()})));n(),ub(H(`div.screen`,null,hb(`The three races`),r,t))}var s8=(e,t,n)=>H(`div.sw`,null,...Te.map((r,i)=>H(`button`+(i===e?`.on`:``),{style:`background:${B(r)}`,title:z[i],"aria-label":z[i],disabled:i!==e&&t.includes(i),onclick:()=>n(i)}))),c8=(e,t,n=!0)=>H(`div.maps`,null,...[...ce,...bb].map((r,i)=>{let a=rn(r,132,!0);return H(`button.mapBtn`+(r.name===e.name&&r.author===e.author?`.on`:``),{disabled:!n,onclick:()=>{ut(`click`),t(r,i)}},a,H(`span`,null,H(`b`,null,r.name),H(`span.quiet`,null,`${r.starts.length} players, ${P[r.world]}${i>=ce.length?`, by ${r.author}`:``}`)))})),l8=e=>H(`div.raceNote`,{"data-race":e},H(`img`,{src:ob[x[e].main],alt:``}),H(`div`,null,H(`h3`,null,x[e].name),H(`p`,null,x[e].tagline),H(`p.quiet`,{style:`max-width:64ch`},x[e].lore))),u8=ce[0],d8=[{type:`human`,name:``,race:`covenant`,color:0,team:0,level:`soldier`},{type:`ai`,name:``,race:`skarn`,color:3,team:1,level:`soldier`}];async function f8(){await xb();let e=H(`div.screen`),t=()=>{let n=u8.starts.length;for(d8.length=Math.min(d8.length,n);d8.length<n;){let e=Te.findIndex((e,t)=>!d8.some(e=>e.color===t));d8.push({type:`ai`,name:``,race:[`aelyth`,`covenant`,`skarn`][d8.length%3],color:e,team:d8.length,level:`soldier`})}n===2&&(d8[0].team=0,d8[1].team=1),d8[0].name=we.name;let r=d8.filter(e=>e.type!==`closed`),i=new Set(r.map(e=>e.team)).size>1,a=e.querySelector(`.maps`)?.scrollTop??0;e.textContent=``,e.append(hb(`Skirmish`),H(`div.setup`,null,c8(u8,e=>{u8=e,t()}),H(`div`,null,H(`div.slots`,null,...d8.map((e,n)=>function(e,t,n,r,i){let a=r.mine||r.host&&e.type!==`human`,o=[...r.online?[[`open`,`Open for a player`]]:[],[`closed`,`Closed`],...Object.keys(S).map(e=>[`ai:`+e,`${S[e].name} AI`])],s=e.type===`human`?H(`b`,null,e.name+(r.mine?` (you)`:``)):H(`select`,{disabled:!r.host,"aria-label":`Player ${t+1} type`,title:e.type===`ai`?S[e.level].desc:``,onchange:e=>{let[t,n]=e.target.value.split(`:`);i({type:t,...n?{level:n}:{}})}},...o.map(([t,n])=>H(`option`,{value:t,selected:t===(e.type===`ai`?`ai:`+e.level:e.type)},n)));return e.type===`open`||e.type===`closed`?H(`div.slot.free`,{style:`--race:#41326f`},H(`span.num`,null,String(t+1)),s,H(`span.quiet`,null,e.type===`open`?`Waiting for someone to join`:``)):H(`div.slot`,{"data-race":e.race},H(`span.num`,null,String(t+1)),s,H(`select`,{disabled:!a,"aria-label":`Race`,onchange:e=>i({race:e.target.value})},...Object.keys(x).map(t=>H(`option`,{value:t,selected:t===e.race},x[t].name))),n.length>2?H(`select`,{disabled:!a,"aria-label":`Team`,onchange:e=>i({team:+e.target.value})},...n.map((t,n)=>H(`option`,{value:String(n),selected:n===e.team},`Team ${n+1}`))):H(`span`),a?s8(e.color,n.filter(t=>t!==e&&(t.type===`ai`||t.type===`human`)).map(e=>e.color),e=>i({color:e})):H(`span`))}(e,n,d8,{mine:n===0,host:!0,online:!1},n=>{Object.assign(e,n),t()}))),l8(d8[0].race),H(`div.actions`,null,mb(`Start match`,()=>{i&&p8()},`.go`),n>2?mb(`Two teams`,()=>{d8.forEach((e,t)=>e.team=t%2),t()},`.sm`):null,n>2?mb(`Free for all`,()=>{d8.forEach((e,t)=>e.team=t),t()},`.sm`):null,i?null:H(`span.need`,null,`Add an opponent on another team first.`))))),e.querySelector(`.maps`).scrollTop=a};t(),ub(e)}function p8(){let e=d8.filter(e=>e.type!==`closed`),t=[...new Set(e.map(e=>e.team))].sort(),n=u8.starts.map((e,t)=>t);for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}wb({setup:{map:u8,seed:Math.floor(Math.random()*2**31),players:e.map((e,r)=>({race:e.race,team:t.indexOf(e.team),name:e.type===`human`?we.name:`${S[e.level].name} AI`,color:e.color,ai:e.type===`human`?null:e.level,start:n[r]}))},balance:sb,me:0,again:p8})}function m8(){let e=on(),t=H(`input`,{type:`file`,accept:`.json`,style:`display:none`,onchange:async e=>{let t=e.target.files?.[0];if(t)try{let e=JSON.parse(await t.text());if(!(e.v>=1)||!e.setup||!Array.isArray(e.log))throw 0;e.v===5?h8(e):g8(`That replay was recorded with a different version of the game, so it can no longer be played back.`)}catch{g8(`That file is not an Umbral Dominion replay.`)}}});ub(H(`div.screen`,null,H(`header`,null,H(`h2`,null,`Replays`),mb(`Open a file`,()=>t.click()),mb(`Back`,r8)),t,e.length?H(`div.list`,null,...e.map((e,t)=>H(`div.row`,null,H(`div`,null,H(`b`,null,e.name),H(`p.quiet`,null,`${gt(e.ticks/20)}, ${new Date(e.date).toLocaleString()}`)),e.v===5?mb(`Watch`,()=>h8(e),`.sm.go`):H(`span.quiet`,null,`From an earlier version`),mb(`Save file`,()=>_8(`${e.name}.json`,e),`.sm`),mb(`Delete`,()=>{sn(t),m8()},`.sm`)))):H(`p.quiet`,null,`Matches longer than 30 seconds are kept here, up to the last ten. Play one to get started.`)))}var h8=e=>wb({setup:e.setup,balance:e.balance??b,me:-1,replay:e,exit:m8}),g8=e=>pb(H(`p`,null,e),mb(`OK`,fb,`.go`)),_8=(e,t)=>{let n=H(`a`,{href:URL.createObjectURL(new Blob([JSON.stringify(t)],{type:`application/json`})),download:e.replace(/[^\w .-]/g,`_`)});n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)};lb.umbral={play:wb,get balance(){return sb},MAPS:ce,title:r8},addEventListener(`pointerdown`,()=>st(),{once:!0}),async function(){ub(H(`div.screen.load`,null,`Lighting the glass`)),await Promise.all([Sb(),document.fonts.ready]),await new Promise(e=>setTimeout(e,30));try{Cb(sb)}catch(e){console.error(e),ub(H(`div.screen`,null,H(`h2`,null,`3D graphics are off`),H(`p`,{style:`margin-top:16px;max-width:60ch`},`Umbral Dominion needs WebGL 2. If the picture was lost during a match, press F5, or close the browser completely and reopen it. Otherwise turn on hardware acceleration in your browser settings, then reload this page.`)));return}ub(H(`button.screen.gate`,{onclick:async()=>{st(),Se&&document.documentElement.requestFullscreen?.().catch(()=>{}),we.intro?(await ib(async()=>{let{intro:e}=await import(`./intro-DULRTGTr.js`);return{intro:e}},[],import.meta.url)).intro(r8):r8()}},H(`div`,null,H(`h1`,null,`Umbral Dominion`),H(`p`,null,Se?`Tap to begin`:`Click to begin`)))).focus()}();export{we as A,ce as B,Ct as C,pt as D,ft as E,he as F,F as G,P as H,ve as I,o as J,b as K,_e as L,fe as M,de as N,ut as O,pe as P,me as R,hn as S,gt as T,ae as U,se as V,ie as W,w6 as _,mb as a,vn as b,Tb as c,vb as d,pb as f,r8 as g,ub as h,sb as i,ge as j,Se as k,hb as l,yb as m,gb as n,_8 as o,wb as p,x as q,ob as r,Cb as s,g8 as t,Sb as u,X as v,H as w,mn as x,Y as y,xe as z};