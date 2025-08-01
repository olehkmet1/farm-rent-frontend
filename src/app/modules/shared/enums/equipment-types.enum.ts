export enum EquipmentType {
  // Tractors and Heavy Machinery
  TRACTOR_COMPACT = 'tractor_compact',
  TRACTOR_UTILITY = 'tractor_utility',
  TRACTOR_ROW_CROP = 'tractor_row_crop',
  TRACTOR_ARTICULATED = 'tractor_articulated',
  TRACTOR_CRAWLER = 'tractor_crawler',
  
  // Harvesting Equipment
  COMBINE_HARVESTER = 'combine_harvester',
  FORAGE_HARVESTER = 'forage_harvester',
  COTTON_PICKER = 'cotton_picker',
  POTATO_HARVESTER = 'potato_harvester',
  SUGAR_BEET_HARVESTER = 'sugar_beet_harvester',
  
  // Planting and Seeding Equipment
  PLANTER_ROW_CROP = 'planter_row_crop',
  PLANTER_NO_TILL = 'planter_no_till',
  DRILL_GRAIN = 'drill_grain',
  DRILL_GRASS = 'drill_grass',
  TRANSPLANTER = 'transplanter',
  
  // Tillage Equipment
  PLOW_MOULD_BOARD = 'plow_mould_board',
  PLOW_CHISEL = 'plow_chisel',
  DISK_HARROW = 'disk_harrow',
  FIELD_CULTIVATOR = 'field_cultivator',
  ROTARY_TILLER = 'rotary_tiller',
  
  // Irrigation Equipment
  PIVOT_IRRIGATION = 'pivot_irrigation',
  DRIP_IRRIGATION = 'drip_irrigation',
  SPRINKLER_SYSTEM = 'sprinkler_system',
  WATER_PUMP = 'water_pump',
  IRRIGATION_CONTROLLER = 'irrigation_controller',
  
  // Livestock Equipment
  FEED_MIXER = 'feed_mixer',
  MILKING_MACHINE = 'milking_machine',
  MANURE_SPREADER = 'manure_spreader',
  LIVESTOCK_TRAILER = 'livestock_trailer',
  FENCING_EQUIPMENT = 'fencing_equipment',
  
  // Tools and Attachments
  LOADER_FRONT_END = 'loader_front_end',
  BACKHOE = 'backhoe',
  MOWER_ROTARY = 'mower_rotary',
  MOWER_FINISH = 'mower_finish',
  SPRAYER_BOOM = 'sprayer_boom',
  
  // Storage and Handling
  GRAIN_AUGER = 'grain_auger',
  CONVEYOR_BELT = 'conveyor_belt',
  GRAIN_DRYER = 'grain_dryer',
  SILO = 'silo',
  BALE_HANDLER = 'bale_handler',
  
  // Other Equipment
  GENERATOR = 'generator',
  COMPRESSOR = 'compressor',
  WELDER = 'welder',
  FORKLIFT = 'forklift',
  OTHER = 'other'
}

export const EQUIPMENT_TYPE_LABELS: Record<EquipmentType, string> = {
  [EquipmentType.TRACTOR_COMPACT]: 'Compact Tractor',
  [EquipmentType.TRACTOR_UTILITY]: 'Utility Tractor',
  [EquipmentType.TRACTOR_ROW_CROP]: 'Row Crop Tractor',
  [EquipmentType.TRACTOR_ARTICULATED]: 'Articulated Tractor',
  [EquipmentType.TRACTOR_CRAWLER]: 'Crawler Tractor',
  
  [EquipmentType.COMBINE_HARVESTER]: 'Combine Harvester',
  [EquipmentType.FORAGE_HARVESTER]: 'Forage Harvester',
  [EquipmentType.COTTON_PICKER]: 'Cotton Picker',
  [EquipmentType.POTATO_HARVESTER]: 'Potato Harvester',
  [EquipmentType.SUGAR_BEET_HARVESTER]: 'Sugar Beet Harvester',
  
  [EquipmentType.PLANTER_ROW_CROP]: 'Row Crop Planter',
  [EquipmentType.PLANTER_NO_TILL]: 'No-Till Planter',
  [EquipmentType.DRILL_GRAIN]: 'Grain Drill',
  [EquipmentType.DRILL_GRASS]: 'Grass Drill',
  [EquipmentType.TRANSPLANTER]: 'Transplanter',
  
  [EquipmentType.PLOW_MOULD_BOARD]: 'Mould Board Plow',
  [EquipmentType.PLOW_CHISEL]: 'Chisel Plow',
  [EquipmentType.DISK_HARROW]: 'Disk Harrow',
  [EquipmentType.FIELD_CULTIVATOR]: 'Field Cultivator',
  [EquipmentType.ROTARY_TILLER]: 'Rotary Tiller',
  
  [EquipmentType.PIVOT_IRRIGATION]: 'Pivot Irrigation',
  [EquipmentType.DRIP_IRRIGATION]: 'Drip Irrigation',
  [EquipmentType.SPRINKLER_SYSTEM]: 'Sprinkler System',
  [EquipmentType.WATER_PUMP]: 'Water Pump',
  [EquipmentType.IRRIGATION_CONTROLLER]: 'Irrigation Controller',
  
  [EquipmentType.FEED_MIXER]: 'Feed Mixer',
  [EquipmentType.MILKING_MACHINE]: 'Milking Machine',
  [EquipmentType.MANURE_SPREADER]: 'Manure Spreader',
  [EquipmentType.LIVESTOCK_TRAILER]: 'Livestock Trailer',
  [EquipmentType.FENCING_EQUIPMENT]: 'Fencing Equipment',
  
  [EquipmentType.LOADER_FRONT_END]: 'Front End Loader',
  [EquipmentType.BACKHOE]: 'Backhoe',
  [EquipmentType.MOWER_ROTARY]: 'Rotary Mower',
  [EquipmentType.MOWER_FINISH]: 'Finish Mower',
  [EquipmentType.SPRAYER_BOOM]: 'Boom Sprayer',
  
  [EquipmentType.GRAIN_AUGER]: 'Grain Auger',
  [EquipmentType.CONVEYOR_BELT]: 'Conveyor Belt',
  [EquipmentType.GRAIN_DRYER]: 'Grain Dryer',
  [EquipmentType.SILO]: 'Silo',
  [EquipmentType.BALE_HANDLER]: 'Bale Handler',
  
  [EquipmentType.GENERATOR]: 'Generator',
  [EquipmentType.COMPRESSOR]: 'Compressor',
  [EquipmentType.WELDER]: 'Welder',
  [EquipmentType.FORKLIFT]: 'Forklift',
  [EquipmentType.OTHER]: 'Other Equipment'
};

export const EQUIPMENT_TYPE_CATEGORIES: Record<EquipmentType, string> = {
  [EquipmentType.TRACTOR_COMPACT]: 'Tractors',
  [EquipmentType.TRACTOR_UTILITY]: 'Tractors',
  [EquipmentType.TRACTOR_ROW_CROP]: 'Tractors',
  [EquipmentType.TRACTOR_ARTICULATED]: 'Tractors',
  [EquipmentType.TRACTOR_CRAWLER]: 'Tractors',
  
  [EquipmentType.COMBINE_HARVESTER]: 'Harvesters',
  [EquipmentType.FORAGE_HARVESTER]: 'Harvesters',
  [EquipmentType.COTTON_PICKER]: 'Harvesters',
  [EquipmentType.POTATO_HARVESTER]: 'Harvesters',
  [EquipmentType.SUGAR_BEET_HARVESTER]: 'Harvesters',
  
  [EquipmentType.PLANTER_ROW_CROP]: 'Planting Equipment',
  [EquipmentType.PLANTER_NO_TILL]: 'Planting Equipment',
  [EquipmentType.DRILL_GRAIN]: 'Planting Equipment',
  [EquipmentType.DRILL_GRASS]: 'Planting Equipment',
  [EquipmentType.TRANSPLANTER]: 'Planting Equipment',
  
  [EquipmentType.PLOW_MOULD_BOARD]: 'Tillage Equipment',
  [EquipmentType.PLOW_CHISEL]: 'Tillage Equipment',
  [EquipmentType.DISK_HARROW]: 'Tillage Equipment',
  [EquipmentType.FIELD_CULTIVATOR]: 'Tillage Equipment',
  [EquipmentType.ROTARY_TILLER]: 'Tillage Equipment',
  
  [EquipmentType.PIVOT_IRRIGATION]: 'Irrigation',
  [EquipmentType.DRIP_IRRIGATION]: 'Irrigation',
  [EquipmentType.SPRINKLER_SYSTEM]: 'Irrigation',
  [EquipmentType.WATER_PUMP]: 'Irrigation',
  [EquipmentType.IRRIGATION_CONTROLLER]: 'Irrigation',
  
  [EquipmentType.FEED_MIXER]: 'Livestock Equipment',
  [EquipmentType.MILKING_MACHINE]: 'Livestock Equipment',
  [EquipmentType.MANURE_SPREADER]: 'Livestock Equipment',
  [EquipmentType.LIVESTOCK_TRAILER]: 'Livestock Equipment',
  [EquipmentType.FENCING_EQUIPMENT]: 'Livestock Equipment',
  
  [EquipmentType.LOADER_FRONT_END]: 'Tools',
  [EquipmentType.BACKHOE]: 'Tools',
  [EquipmentType.MOWER_ROTARY]: 'Tools',
  [EquipmentType.MOWER_FINISH]: 'Tools',
  [EquipmentType.SPRAYER_BOOM]: 'Tools',
  
  [EquipmentType.GRAIN_AUGER]: 'Storage & Handling',
  [EquipmentType.CONVEYOR_BELT]: 'Storage & Handling',
  [EquipmentType.GRAIN_DRYER]: 'Storage & Handling',
  [EquipmentType.SILO]: 'Storage & Handling',
  [EquipmentType.BALE_HANDLER]: 'Storage & Handling',
  
  [EquipmentType.GENERATOR]: 'Other',
  [EquipmentType.COMPRESSOR]: 'Other',
  [EquipmentType.WELDER]: 'Other',
  [EquipmentType.FORKLIFT]: 'Other',
  [EquipmentType.OTHER]: 'Other'
};

export const EQUIPMENT_TYPE_DESCRIPTIONS: Record<EquipmentType, string> = {
  [EquipmentType.TRACTOR_COMPACT]: 'Small tractors ideal for small farms, landscaping, and light agricultural work',
  [EquipmentType.TRACTOR_UTILITY]: 'Versatile tractors suitable for various farming operations',
  [EquipmentType.TRACTOR_ROW_CROP]: 'Specialized tractors designed for row crop farming',
  [EquipmentType.TRACTOR_ARTICULATED]: 'Large tractors with articulated steering for heavy-duty operations',
  [EquipmentType.TRACTOR_CRAWLER]: 'Tracked tractors for challenging terrain and heavy loads',
  
  [EquipmentType.COMBINE_HARVESTER]: 'Multi-purpose harvesting machine for grain crops',
  [EquipmentType.FORAGE_HARVESTER]: 'Specialized harvester for forage crops like corn and grass',
  [EquipmentType.COTTON_PICKER]: 'Machine designed specifically for cotton harvesting',
  [EquipmentType.POTATO_HARVESTER]: 'Specialized equipment for potato harvesting',
  [EquipmentType.SUGAR_BEET_HARVESTER]: 'Equipment designed for sugar beet harvesting',
  
  [EquipmentType.PLANTER_ROW_CROP]: 'Precision planting equipment for row crops',
  [EquipmentType.PLANTER_NO_TILL]: 'Planting equipment for no-till farming systems',
  [EquipmentType.DRILL_GRAIN]: 'Equipment for planting small grain crops',
  [EquipmentType.DRILL_GRASS]: 'Specialized drill for grass and forage seeding',
  [EquipmentType.TRANSPLANTER]: 'Equipment for transplanting seedlings',
  
  [EquipmentType.PLOW_MOULD_BOARD]: 'Primary tillage equipment for soil inversion',
  [EquipmentType.PLOW_CHISEL]: 'Deep tillage equipment for soil fracturing',
  [EquipmentType.DISK_HARROW]: 'Secondary tillage equipment for soil preparation',
  [EquipmentType.FIELD_CULTIVATOR]: 'Equipment for seedbed preparation',
  [EquipmentType.ROTARY_TILLER]: 'Power-driven tillage equipment for intensive soil preparation',
  
  [EquipmentType.PIVOT_IRRIGATION]: 'Center pivot irrigation system for large fields',
  [EquipmentType.DRIP_IRRIGATION]: 'Precision irrigation system with water delivery to plant roots',
  [EquipmentType.SPRINKLER_SYSTEM]: 'Overhead irrigation system for crop watering',
  [EquipmentType.WATER_PUMP]: 'Equipment for water movement and pressurization',
  [EquipmentType.IRRIGATION_CONTROLLER]: 'Automated system for irrigation management',
  
  [EquipmentType.FEED_MIXER]: 'Equipment for mixing livestock feed ingredients',
  [EquipmentType.MILKING_MACHINE]: 'Automated equipment for dairy cow milking',
  [EquipmentType.MANURE_SPREADER]: 'Equipment for applying manure to fields',
  [EquipmentType.LIVESTOCK_TRAILER]: 'Transportation equipment for livestock',
  [EquipmentType.FENCING_EQUIPMENT]: 'Tools and equipment for fence installation and maintenance',
  
  [EquipmentType.LOADER_FRONT_END]: 'Front-mounted loader for material handling',
  [EquipmentType.BACKHOE]: 'Excavation and digging equipment',
  [EquipmentType.MOWER_ROTARY]: 'Heavy-duty mowing equipment for rough terrain',
  [EquipmentType.MOWER_FINISH]: 'Precision mowing equipment for lawns and pastures',
  [EquipmentType.SPRAYER_BOOM]: 'Equipment for applying pesticides and fertilizers',
  
  [EquipmentType.GRAIN_AUGER]: 'Equipment for moving grain and other bulk materials',
  [EquipmentType.CONVEYOR_BELT]: 'Continuous material handling equipment',
  [EquipmentType.GRAIN_DRYER]: 'Equipment for drying harvested grain',
  [EquipmentType.SILO]: 'Storage structure for grain and other bulk materials',
  [EquipmentType.BALE_HANDLER]: 'Equipment for handling hay and straw bales',
  
  [EquipmentType.GENERATOR]: 'Power generation equipment for farm operations',
  [EquipmentType.COMPRESSOR]: 'Air compression equipment for various farm uses',
  [EquipmentType.WELDER]: 'Welding equipment for repairs and fabrication',
  [EquipmentType.FORKLIFT]: 'Material handling equipment for farm operations',
  [EquipmentType.OTHER]: 'Other specialized farm equipment'
}; 