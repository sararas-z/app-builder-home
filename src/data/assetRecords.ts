export type AssetStatus = 'In use' | 'Available' | 'Under repair' | 'On hold' | 'Missing' | 'Retired'

export interface AssetRecord {
  id: string
  name: string
  assetType: string
  model: string
  status: AssetStatus
  location: string
  purchaseDate: string
  user: string
  /* Columns hidden by default — shown via the "Edit columns" drawer. */
  organization: string
  serialNumber: string
  assetTag: string
  manufacturer: string
  purchaseCost: string
  vendor: string
  warrantyExpiration: string
  externalId: string
}

/** Core fields authored by hand; the hidden columns are derived below. */
type BaseAssetRecord = Pick<
  AssetRecord,
  'id' | 'name' | 'assetType' | 'model' | 'status' | 'location' | 'purchaseDate' | 'user'
>

/** Sample asset records for Netflix IT Asset Management. */
const baseRecords: BaseAssetRecord[] = [
  { id: '1', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M3 Max', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-11-15', user: 'Sarah Chen' },
  { id: '2', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M3 Pro', status: 'In use', location: 'Los Angeles', purchaseDate: '2024-10-22', user: 'Marcus Rodriguez' },
  { id: '3', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M2 Max', status: 'In use', location: 'Los Gatos', purchaseDate: '2023-08-14', user: 'Emily Zhang' },
  { id: '4', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M2 Pro', status: 'Available', location: 'Los Gatos', purchaseDate: '2024-03-05', user: '-' },
  { id: '5', name: 'MacBook Air 15', assetType: 'Laptop', model: 'M3', status: 'In use', location: 'New York', purchaseDate: '2024-09-18', user: 'Jordan Kim' },
  { id: '6', name: 'MacBook Air 13', assetType: 'Laptop', model: 'M2', status: 'In use', location: 'Amsterdam', purchaseDate: '2023-11-30', user: 'Lucas van der Berg' },
  { id: '7', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M1 Max', status: 'Under repair', location: 'Los Gatos', purchaseDate: '2022-05-20', user: '-' },
  { id: '8', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M1 Pro', status: 'Retired', location: 'Los Gatos', purchaseDate: '2021-11-08', user: '-' },
  { id: '9', name: 'Dell XPS 15', assetType: 'Laptop', model: '9530', status: 'In use', location: 'London', purchaseDate: '2024-06-12', user: 'Olivia Thompson' },
  { id: '10', name: 'Dell XPS 13 Plus', assetType: 'Laptop', model: '9320', status: 'Available', location: 'Singapore', purchaseDate: '2024-07-25', user: '-' },
  { id: '11', name: 'ThinkPad X1 Carbon', assetType: 'Laptop', model: 'Gen 11', status: 'In use', location: 'Tokyo', purchaseDate: '2024-05-08', user: 'Yuki Tanaka' },
  { id: '12', name: 'ThinkPad X1 Carbon', assetType: 'Laptop', model: 'Gen 10', status: 'Retired', location: 'Los Gatos', purchaseDate: '2022-03-15', user: '-' },
  { id: '13', name: 'Surface Laptop 5', assetType: 'Laptop', model: 'i7', status: 'In use', location: 'Seattle', purchaseDate: '2023-10-11', user: 'Alex Martinez' },
  { id: '14', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M3 Pro', status: 'In use', location: 'Los Angeles', purchaseDate: '2025-01-20', user: 'Priya Patel' },
  { id: '15', name: 'MacBook Air 15', assetType: 'Laptop', model: 'M2', status: 'On hold', location: 'Los Gatos', purchaseDate: '2023-07-14', user: '-' },
  { id: '16', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M3', status: 'In use', location: 'Austin', purchaseDate: '2024-12-03', user: 'Ryan Cooper' },
  { id: '17', name: 'Dell Precision 5570', assetType: 'Laptop', model: 'i9', status: 'In use', location: 'Portland', purchaseDate: '2023-09-22', user: 'Sophie Anderson' },
  { id: '18', name: 'HP ZBook Fury 15', assetType: 'Laptop', model: 'G10', status: 'In use', location: 'Vancouver', purchaseDate: '2024-04-17', user: 'Chris Lee' },
  { id: '19', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M2 Pro', status: 'Available', location: 'Los Gatos', purchaseDate: '2023-06-08', user: '-' },
  { id: '20', name: 'MacBook Air 13', assetType: 'Laptop', model: 'M3', status: 'In use', location: 'Paris', purchaseDate: '2024-11-28', user: 'Marie Dubois' },
  { id: '21', name: 'ThinkPad P1 Gen 6', assetType: 'Laptop', model: 'i9', status: 'In use', location: 'Berlin', purchaseDate: '2024-08-05', user: 'Hans Mueller' },
  { id: '22', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M1 Pro', status: 'Missing', location: 'Los Gatos', purchaseDate: '2022-01-12', user: '-' },
  { id: '23', name: 'MacBook Air 15', assetType: 'Laptop', model: 'M3', status: 'In use', location: 'Mexico City', purchaseDate: '2025-02-10', user: 'Diego Hernandez' },
  { id: '24', name: 'Dell XPS 17', assetType: 'Laptop', model: '9730', status: 'In use', location: 'Mumbai', purchaseDate: '2024-09-30', user: 'Raj Kumar' },
  { id: '25', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M3 Max', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-12-18', user: 'Kevin Nguyen' },
  { id: '26', name: 'Surface Laptop Studio', assetType: 'Laptop', model: 'i7', status: 'Available', location: 'Chicago', purchaseDate: '2023-12-20', user: '-' },
  { id: '27', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M2', status: 'In use', location: 'São Paulo', purchaseDate: '2023-05-16', user: 'Isabella Silva' },
  { id: '28', name: 'ThinkPad X1 Yoga', assetType: 'Laptop', model: 'Gen 8', status: 'Under repair', location: 'Los Gatos', purchaseDate: '2024-02-28', user: '-' },
  { id: '29', name: 'MacBook Air 13', assetType: 'Laptop', model: 'M2', status: 'In use', location: 'Seoul', purchaseDate: '2023-04-11', user: 'Min-Jun Park' },
  { id: '30', name: 'Dell Latitude 7440', assetType: 'Laptop', model: 'i7', status: 'In use', location: 'Sydney', purchaseDate: '2024-07-09', user: 'Emma Wilson' },
  { id: '31', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M1 Pro', status: 'Retired', location: 'Los Gatos', purchaseDate: '2021-12-05', user: '-' },
  { id: '32', name: 'HP Elite Dragonfly', assetType: 'Laptop', model: 'G4', status: 'In use', location: 'Toronto', purchaseDate: '2024-10-14', user: 'James Brown' },
  { id: '33', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M3 Pro', status: 'In use', location: 'Los Angeles', purchaseDate: '2025-01-05', user: 'Nina Foster' },
  { id: '34', name: 'MacBook Air 15', assetType: 'Laptop', model: 'M3', status: 'On hold', location: 'New York', purchaseDate: '2024-08-22', user: '-' },
  { id: '35', name: 'ThinkPad T14s', assetType: 'Laptop', model: 'Gen 4', status: 'Available', location: 'Los Gatos', purchaseDate: '2024-04-30', user: '-' },
  { id: '36', name: 'MacBook Pro 16', assetType: 'Laptop', model: 'M2 Max', status: 'In use', location: 'Los Gatos', purchaseDate: '2023-09-07', user: 'David Park' },
  { id: '37', name: 'Dell XPS 15', assetType: 'Laptop', model: '9520', status: 'Retired', location: 'London', purchaseDate: '2022-06-18', user: '-' },
  { id: '38', name: 'MacBook Air 13', assetType: 'Laptop', model: 'M1', status: 'Retired', location: 'Los Gatos', purchaseDate: '2021-03-22', user: '-' },
  { id: '39', name: 'Surface Pro 9', assetType: 'Laptop', model: 'i7', status: 'In use', location: 'Boston', purchaseDate: '2023-11-14', user: 'Rachel Green' },
  { id: '40', name: 'MacBook Pro 14', assetType: 'Laptop', model: 'M3', status: 'In use', location: 'Amsterdam', purchaseDate: '2024-11-02', user: 'Thomas de Vries' },
  { id: '41', name: 'Mac Studio', assetType: 'Desktop', model: 'M2 Ultra', status: 'In use', location: 'Los Gatos', purchaseDate: '2023-08-25', user: 'Alex Rivera' },
  { id: '42', name: 'Mac Studio', assetType: 'Desktop', model: 'M2 Max', status: 'In use', location: 'Los Angeles', purchaseDate: '2023-10-10', user: 'Maya Johnson' },
  { id: '43', name: 'iMac 24', assetType: 'Desktop', model: 'M3', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-05-14', user: 'Lisa Wong' },
  { id: '44', name: 'iMac 24', assetType: 'Desktop', model: 'M1', status: 'Available', location: 'New York', purchaseDate: '2022-09-20', user: '-' },
  { id: '45', name: 'Mac Mini', assetType: 'Desktop', model: 'M2 Pro', status: 'In use', location: 'Austin', purchaseDate: '2023-12-08', user: 'Tom Harris' },
  { id: '46', name: 'Mac Mini', assetType: 'Desktop', model: 'M2', status: 'Available', location: 'Los Gatos', purchaseDate: '2023-07-19', user: '-' },
  { id: '47', name: 'Mac Pro', assetType: 'Desktop', model: '2023', status: 'In use', location: 'Los Angeles', purchaseDate: '2024-02-14', user: 'Victor Chen' },
  { id: '48', name: 'Dell Precision 7920', assetType: 'Desktop', model: 'Tower', status: 'In use', location: 'Vancouver', purchaseDate: '2023-04-05', user: 'Amanda Lee' },
  { id: '49', name: 'HP Z8 G5', assetType: 'Desktop', model: 'Workstation', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-06-28', user: 'Robert Kim' },
  { id: '50', name: 'ThinkStation P360', assetType: 'Desktop', model: 'Ultra', status: 'Under repair', location: 'London', purchaseDate: '2023-11-22', user: '-' },
  { id: '51', name: 'Mac Studio', assetType: 'Desktop', model: 'M1 Max', status: 'Retired', location: 'Los Gatos', purchaseDate: '2022-07-30', user: '-' },
  { id: '52', name: 'iMac 27', assetType: 'Desktop', model: 'Intel i9', status: 'Retired', location: 'Los Angeles', purchaseDate: '2020-08-12', user: '-' },
  { id: '53', name: 'Dell OptiPlex 7090', assetType: 'Desktop', model: 'SFF', status: 'Available', location: 'Austin', purchaseDate: '2023-09-15', user: '-' },
  { id: '54', name: 'HP Z2 Tower', assetType: 'Desktop', model: 'G9', status: 'In use', location: 'Portland', purchaseDate: '2024-03-20', user: 'Jessica Taylor' },
  { id: '55', name: 'Mac Mini', assetType: 'Desktop', model: 'M1', status: 'On hold', location: 'Los Gatos', purchaseDate: '2022-10-18', user: '-' },
  { id: '56', name: 'iMac 24', assetType: 'Desktop', model: 'M3', status: 'In use', location: 'Singapore', purchaseDate: '2024-09-05', user: 'Wei Zhang' },
  { id: '57', name: 'HP Z2 Mini', assetType: 'Desktop', model: 'G9', status: 'Available', location: 'Tokyo', purchaseDate: '2024-01-11', user: '-' },
  { id: '58', name: 'ThinkCentre M90', assetType: 'Desktop', model: 'Tiny', status: 'In use', location: 'Berlin', purchaseDate: '2023-06-23', user: 'Petra Schmidt' },
  { id: '59', name: 'Mac Studio', assetType: 'Desktop', model: 'M2 Ultra', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-07-17', user: 'Michael Chen' },
  { id: '60', name: 'Dell Precision 3660', assetType: 'Desktop', model: 'Tower', status: 'In use', location: 'Chicago', purchaseDate: '2024-11-09', user: 'Daniel Moore' },
  { id: '61', name: 'iPhone 15 Pro Max', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-10-05', user: 'Sarah Chen' },
  { id: '62', name: 'iPhone 15 Pro', assetType: 'Mobile', model: '128GB', status: 'In use', location: 'New York', purchaseDate: '2024-09-20', user: 'Jordan Kim' },
  { id: '63', name: 'iPhone 14 Pro', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Los Angeles', purchaseDate: '2023-11-15', user: 'Marcus Rodriguez' },
  { id: '64', name: 'iPhone 15', assetType: 'Mobile', model: '128GB', status: 'Available', location: 'Los Gatos', purchaseDate: '2024-10-12', user: '-' },
  { id: '65', name: 'Samsung Galaxy S24', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'London', purchaseDate: '2024-03-08', user: 'Olivia Thompson' },
  { id: '66', name: 'iPhone 14', assetType: 'Mobile', model: '128GB', status: 'Under repair', location: 'Los Gatos', purchaseDate: '2023-10-18', user: '-' },
  { id: '67', name: 'Google Pixel 8 Pro', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Austin', purchaseDate: '2024-02-25', user: 'Ryan Cooper' },
  { id: '68', name: 'iPhone 13 Pro', assetType: 'Mobile', model: '256GB', status: 'Retired', location: 'Los Gatos', purchaseDate: '2022-05-10', user: '-' },
  { id: '69', name: 'iPhone 15 Pro Max', assetType: 'Mobile', model: '512GB', status: 'In use', location: 'Los Angeles', purchaseDate: '2024-11-22', user: 'Priya Patel' },
  { id: '70', name: 'Samsung Galaxy S23', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Singapore', purchaseDate: '2023-07-14', user: 'Wei Zhang' },
  { id: '71', name: 'iPhone 14 Pro Max', assetType: 'Mobile', model: '512GB', status: 'On hold', location: 'Los Gatos', purchaseDate: '2023-09-05', user: '-' },
  { id: '72', name: 'iPhone 15 Pro', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Amsterdam', purchaseDate: '2024-10-28', user: 'Lucas van der Berg' },
  { id: '73', name: 'Google Pixel 7 Pro', assetType: 'Mobile', model: '128GB', status: 'Retired', location: 'Los Gatos', purchaseDate: '2022-11-20', user: '-' },
  { id: '74', name: 'iPhone 15', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Tokyo', purchaseDate: '2024-09-15', user: 'Yuki Tanaka' },
  { id: '75', name: 'Samsung Galaxy S24 Ultra', assetType: 'Mobile', model: '512GB', status: 'In use', location: 'Seoul', purchaseDate: '2024-04-18', user: 'Min-Jun Park' },
  { id: '76', name: 'iPhone 14 Plus', assetType: 'Mobile', model: '256GB', status: 'Available', location: 'Los Gatos', purchaseDate: '2023-12-08', user: '-' },
  { id: '77', name: 'iPhone 15 Pro', assetType: 'Mobile', model: '128GB', status: 'In use', location: 'Paris', purchaseDate: '2024-11-11', user: 'Marie Dubois' },
  { id: '78', name: 'Google Pixel 8', assetType: 'Mobile', model: '128GB', status: 'In use', location: 'Vancouver', purchaseDate: '2024-05-22', user: 'Chris Lee' },
  { id: '79', name: 'iPhone 13', assetType: 'Mobile', model: '128GB', status: 'Missing', location: 'Los Angeles', purchaseDate: '2022-08-16', user: '-' },
  { id: '80', name: 'iPhone 15 Pro Max', assetType: 'Mobile', model: '256GB', status: 'In use', location: 'Los Gatos', purchaseDate: '2024-12-01', user: 'Kevin Nguyen' },
]

const ORGANIZATIONS = ['Netflix Streaming', 'Netflix Studios', 'Netflix Engineering', 'Netflix Product', 'Netflix Data Science', 'Netflix Marketing', 'Netflix Content', 'Netflix Operations']
const VENDORS = ['Apple Business', 'CDW', 'Insight', 'SHI International', 'Connection', 'Amazon Business']
const COSTS = ['$999', '$1,299', '$1,499', '$1,799', '$1,999', '$2,299', '$2,499', '$2,999', '$3,499', '$3,999', '$5,999', '$7,999']

/** Best-effort manufacturer lookup from the asset name. */
const deriveManufacturer = (name: string): string => {
  if (name.startsWith('MacBook') || name.startsWith('iMac') || name.startsWith('Mac')) return 'Apple'
  if (name.startsWith('ThinkPad') || name.startsWith('ThinkStation')) return 'Lenovo'
  if (name.startsWith('Dell')) return 'Dell'
  if (name.startsWith('HP')) return 'HP'
  if (name.startsWith('Surface')) return 'Microsoft'
  return 'Other'
}

/** Adds whole years to a `YYYY-MM-DD` date string. */
const addYears = (isoDate: string, years: number): string => {
  const [year, month, day] = isoDate.split('-')
  return `${Number(year) + years}-${month}-${day}`
}

const pad = (value: number, length: number): string => String(value).padStart(length, '0')

/**
 * Full asset records: the hand-authored core fields plus deterministically
 * derived values for the columns that are hidden by default.
 */
export const assetRecords: AssetRecord[] = baseRecords.map((record, index) => {
  const sequence = index + 1
  return {
    ...record,
    organization: ORGANIZATIONS[index % ORGANIZATIONS.length],
    serialNumber: `SN-${pad((sequence * 7919) % 100000, 5)}`,
    assetTag: `AST-${pad(sequence, 5)}`,
    manufacturer: deriveManufacturer(record.name),
    purchaseCost: COSTS[index % COSTS.length],
    vendor: VENDORS[index % VENDORS.length],
    warrantyExpiration: addYears(record.purchaseDate, 3),
    externalId: `EXT-${pad((sequence * 104729) % 1000000, 6)}`,
  }
})
