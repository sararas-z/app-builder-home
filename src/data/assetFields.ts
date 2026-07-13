/** Standard fields ship with the product; custom fields are user-added. */
export type AssetFieldTag = 'Standard' | 'Custom'

export interface AssetField {
  id: string
  /** Display name of the field (rendered as a link in the table). */
  name: string
  /** The field's input type (e.g. Text, Lookup, Date, Drop-down). */
  fieldType: string
  /** Asset types the field applies to; `['All']` means every asset type. */
  assetTypes: string[]
  /** API/automation key for the field. */
  fieldKey: string
  tag: AssetFieldTag
  /** Creation date, formatted for display (e.g. "Jan 19, 2026"). */
  created: string
  /** Last-updated date, formatted for display (e.g. "Jan 19, 2026"). */
  updated: string
  /** Short description of what the field captures. */
  description: string
}

/**
 * "Asset fields" catalog backing the Asset fields table. Standard fields apply
 * to all asset types and carry the "Standard" tag; custom fields target a
 * specific asset type (Hardware/Mobile) and carry the "Custom" tag.
 */
export const assetFields: AssetField[] = [
  { id: '1', name: 'Name', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'name', tag: 'Standard', created: 'Mar 15, 2019', updated: 'Mar 16, 2020', description: "The asset's display name." },
  { id: '2', name: 'Asset type', fieldType: 'Lookup', assetTypes: ['All'], fieldKey: 'asset_type', tag: 'Standard', created: 'Mar 19, 2024', updated: 'Jun 6, 2025', description: 'The category the asset belongs to.' },
  { id: '3', name: 'Status', fieldType: 'Lookup', assetTypes: ['All'], fieldKey: 'status', tag: 'Standard', created: 'Mar 12, 2021', updated: 'May 5, 2022', description: "The asset's current lifecycle status." },
  { id: '4', name: 'User', fieldType: 'Lookup', assetTypes: ['All'], fieldKey: 'user', tag: 'Standard', created: 'Jul 29, 2023', updated: 'Jul 19, 2024', description: 'The person the asset is assigned to.' },
  { id: '5', name: 'Location', fieldType: 'Lookup', assetTypes: ['All'], fieldKey: 'location', tag: 'Standard', created: 'Aug 26, 2019', updated: 'May 18, 2020', description: 'Where the asset is physically located.' },
  { id: '6', name: 'Organization', fieldType: 'Lookup', assetTypes: ['All'], fieldKey: 'organization', tag: 'Standard', created: 'May 5, 2020', updated: 'May 29, 2020', description: 'The organization that owns the asset.' },
  { id: '7', name: 'Manufacturer', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'manufacturer', tag: 'Standard', created: 'Aug 10, 2021', updated: 'Oct 23, 2021', description: 'The company that made the asset.' },
  { id: '8', name: 'Model', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'model', tag: 'Standard', created: 'Mar 28, 2024', updated: 'Jan 6, 2025', description: "The asset's model name or number." },
  { id: '9', name: 'Serial number', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'serial_number', tag: 'Standard', created: 'Dec 14, 2019', updated: 'May 11, 2020', description: "The manufacturer's serial number." },
  { id: '10', name: 'Asset tag', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'asset_tag', tag: 'Standard', created: 'May 21, 2020', updated: 'Sep 8, 2020', description: 'Your internal asset tag identifier.' },
  { id: '11', name: 'Vendor', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'vendor', tag: 'Standard', created: 'Apr 10, 2020', updated: 'Oct 29, 2020', description: 'The vendor the asset was purchased from.' },
  { id: '12', name: 'Purchase date', fieldType: 'Date', assetTypes: ['All'], fieldKey: 'purchase_date', tag: 'Standard', created: 'Aug 2, 2022', updated: 'Oct 12, 2022', description: 'The date the asset was purchased.' },
  { id: '13', name: 'Purchase cost', fieldType: 'Decimal', assetTypes: ['All'], fieldKey: 'purchase_cost', tag: 'Standard', created: 'Feb 24, 2023', updated: 'Apr 4, 2024', description: 'The amount paid for the asset.' },
  { id: '14', name: 'Warranty expiration', fieldType: 'Date', assetTypes: ['All'], fieldKey: 'warranty_expiration', tag: 'Standard', created: 'Feb 29, 2024', updated: 'Oct 29, 2024', description: "When the asset's warranty ends." },
  { id: '15', name: 'External ID', fieldType: 'Text', assetTypes: ['All'], fieldKey: 'external_id', tag: 'Standard', created: 'Mar 7, 2021', updated: 'Aug 11, 2022', description: 'An identifier from an external system.' },
  { id: '16', name: 'Notes', fieldType: 'Multi-line', assetTypes: ['All'], fieldKey: 'notes', tag: 'Standard', created: 'Oct 30, 2019', updated: 'Apr 1, 2020', description: 'Free-form notes about the asset.' },
  { id: '17', name: 'Operating system', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'operating_system', tag: 'Custom', created: 'Nov 26, 2022', updated: 'Apr 25, 2024', description: 'The operating system installed on the device.' },
  { id: '18', name: 'IP address', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'ip_address', tag: 'Custom', created: 'Aug 30, 2022', updated: 'Jan 4, 2023', description: "The device's network IP address." },
  { id: '19', name: 'MAC address', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'mac_address', tag: 'Custom', created: 'Dec 26, 2020', updated: 'Feb 18, 2021', description: "The device's hardware MAC address." },
  { id: '20', name: 'Storage capacity', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'storage_capacity', tag: 'Custom', created: 'Apr 20, 2021', updated: 'Feb 28, 2022', description: 'Total storage capacity of the device.' },
  { id: '21', name: 'Enrollment status', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'enrollment_status', tag: 'Custom', created: 'Dec 2, 2020', updated: 'Mar 28, 2021', description: "The device's MDM enrollment status." },
  { id: '22', name: 'UDID', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'udid', tag: 'Custom', created: 'Mar 22, 2021', updated: 'Jan 16, 2022', description: "The device's unique device identifier." },
  { id: '23', name: 'Managed', fieldType: 'Drop-down', assetTypes: ['Hardware'], fieldKey: 'managed', tag: 'Custom', created: 'May 21, 2022', updated: 'Dec 17, 2022', description: 'Whether the device is managed.' },
  { id: '24', name: 'Compliance state', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'compliance_state', tag: 'Custom', created: 'May 8, 2020', updated: 'Jun 3, 2021', description: "The device's compliance status." },
  { id: '25', name: 'CPU type', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'cpu_type', tag: 'Custom', created: 'Dec 2, 2022', updated: 'Jun 10, 2023', description: "The device's processor type." },
  { id: '26', name: 'RAM total', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'ram_total', tag: 'Custom', created: 'Jan 3, 2021', updated: 'Aug 2, 2021', description: 'Total memory installed on the device.' },
  { id: '27', name: 'Firmware version', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'firmware_version', tag: 'Custom', created: 'Aug 28, 2019', updated: 'Sep 19, 2020', description: "The device's firmware version." },
  { id: '28', name: 'Phone number', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'phone_number', tag: 'Custom', created: 'Mar 2, 2023', updated: 'Apr 24, 2023', description: "The device's phone number." },
  { id: '29', name: 'Last sync timestamp', fieldType: 'Regex', assetTypes: ['Hardware'], fieldKey: 'last_sync_timestamp', tag: 'Custom', created: 'Sep 7, 2021', updated: 'Jan 23, 2023', description: 'When the device last synced.' },
  { id: '30', name: 'OS version', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'os_version', tag: 'Custom', created: 'Feb 1, 2021', updated: 'Aug 4, 2021', description: 'The installed operating system version.' },
  { id: '31', name: 'Free storage', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'free_storage', tag: 'Custom', created: 'Dec 25, 2019', updated: 'Jul 21, 2020', description: 'Available storage on the device.' },
  { id: '32', name: 'Encryption status', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'encryption_status', tag: 'Custom', created: 'Dec 22, 2019', updated: 'Aug 21, 2020', description: 'Whether device storage is encrypted.' },
  { id: '33', name: 'Device ownership type', fieldType: 'Text', assetTypes: ['Hardware'], fieldKey: 'device_ownership_type', tag: 'Custom', created: 'Apr 21, 2024', updated: 'Nov 17, 2024', description: 'Personal or company-owned device.' },
  { id: '34', name: 'Last sign-in timestamp', fieldType: 'Regex', assetTypes: ['Hardware'], fieldKey: 'last_sign_in_timestamp', tag: 'Custom', created: 'Mar 8, 2023', updated: 'Apr 6, 2023', description: 'When a user last signed in.' },
  { id: '35', name: 'IMEI', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'imei', tag: 'Custom', created: 'Nov 1, 2019', updated: 'Mar 28, 2020', description: "The device's IMEI number." },

  // SOFTWARE PARENT FIELDS
  { id: '36', name: 'License key', fieldType: 'Text', assetTypes: ['Software'], fieldKey: 'license_key', tag: 'Custom', created: 'Jul 1, 2019', updated: 'Nov 4, 2020', description: 'The software license key or activation code.' },
  { id: '37', name: 'License type', fieldType: 'Drop-down', assetTypes: ['Software'], fieldKey: 'license_type', tag: 'Custom', created: 'Mar 14, 2023', updated: 'Apr 10, 2024', description: 'Type of license (perpetual, subscription, volume, etc.).' },
  { id: '38', name: 'License expiration', fieldType: 'Date', assetTypes: ['Software'], fieldKey: 'license_expiration', tag: 'Custom', created: 'May 16, 2024', updated: 'Oct 10, 2025', description: 'When the software license expires.' },
  { id: '39', name: 'License count', fieldType: 'Number', assetTypes: ['Software'], fieldKey: 'license_count', tag: 'Custom', created: 'Dec 29, 2021', updated: 'Oct 27, 2022', description: 'Total number of licenses purchased.' },
  { id: '40', name: 'Installed count', fieldType: 'Number', assetTypes: ['Software'], fieldKey: 'installed_count', tag: 'Custom', created: 'Jan 19, 2019', updated: 'Jul 9, 2020', description: 'Number of active installations.' },
  { id: '41', name: 'Software version', fieldType: 'Text', assetTypes: ['Software'], fieldKey: 'software_version', tag: 'Custom', created: 'Jul 26, 2020', updated: 'Aug 23, 2021', description: 'The installed software version.' },
  { id: '42', name: 'Publisher', fieldType: 'Text', assetTypes: ['Software'], fieldKey: 'publisher', tag: 'Custom', created: 'Dec 1, 2019', updated: 'May 29, 2020', description: 'The software publisher or vendor.' },
  { id: '43', name: 'Support contract', fieldType: 'Drop-down', assetTypes: ['Software'], fieldKey: 'support_contract', tag: 'Custom', created: 'Dec 9, 2019', updated: 'Sep 6, 2020', description: 'Whether a support contract is active.' },
  { id: '44', name: 'Support expiration', fieldType: 'Date', assetTypes: ['Software'], fieldKey: 'support_expiration', tag: 'Custom', created: 'Jun 23, 2020', updated: 'Oct 6, 2020', description: 'When software support ends.' },
  { id: '45', name: 'Compliance status', fieldType: 'Drop-down', assetTypes: ['Software'], fieldKey: 'compliance_status', tag: 'Custom', created: 'Jan 23, 2022', updated: 'Feb 12, 2023', description: 'License compliance state (compliant, over-deployed, etc.).' },

  // CHILDREN FIELDS: MOBILE
  { id: '46', name: 'Carrier', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'carrier', tag: 'Custom', created: 'Feb 3, 2024', updated: 'Sep 9, 2024', description: 'The mobile carrier or network provider.' },
  { id: '47', name: 'Mobile plan type', fieldType: 'Drop-down', assetTypes: ['Mobile'], fieldKey: 'mobile_plan_type', tag: 'Custom', created: 'Jan 22, 2022', updated: 'Aug 24, 2022', description: 'Type of mobile plan (corporate, BYOD, etc.).' },
  { id: '48', name: 'MDM profile name', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'mdm_profile_name', tag: 'Custom', created: 'Oct 1, 2022', updated: 'Oct 14, 2023', description: 'The MDM profile applied to the device.' },
  { id: '49', name: 'SIM card number', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'sim_card_number', tag: 'Custom', created: 'Jun 17, 2024', updated: 'Jul 28, 2025', description: 'The SIM card identifier (ICCID).' },
  { id: '50', name: 'Data usage limit', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'data_usage_limit', tag: 'Custom', created: 'Jul 1, 2020', updated: 'Jun 9, 2021', description: 'Monthly data usage limit for the device.' },
  { id: '51', name: 'Activation lock enabled', fieldType: 'Drop-down', assetTypes: ['Mobile'], fieldKey: 'activation_lock_enabled', tag: 'Custom', created: 'May 22, 2023', updated: 'Jul 11, 2023', description: 'Whether activation lock is enabled.' },
  { id: '52', name: 'Last MDM check-in', fieldType: 'Date', assetTypes: ['Mobile'], fieldKey: 'last_mdm_checkin', tag: 'Custom', created: 'Jul 7, 2023', updated: 'Dec 19, 2024', description: 'When the device last checked in with MDM.' },
  { id: '53', name: 'Roaming enabled', fieldType: 'Drop-down', assetTypes: ['Mobile'], fieldKey: 'roaming_enabled', tag: 'Custom', created: 'Aug 25, 2020', updated: 'May 26, 2021', description: 'Whether roaming is enabled on the device.' },
  { id: '54', name: 'Mobile OS build', fieldType: 'Text', assetTypes: ['Mobile'], fieldKey: 'mobile_os_build', tag: 'Custom', created: 'Jan 6, 2019', updated: 'May 18, 2020', description: 'The specific OS build number.' },

  // CHILDREN FIELDS: LAPTOPS
  { id: '55', name: 'Battery cycle count', fieldType: 'Number', assetTypes: ['Mobile', 'Laptops'], fieldKey: 'battery_cycle_count', tag: 'Custom', created: 'Aug 2, 2021', updated: 'Dec 15, 2021', description: 'Number of charge cycles the battery has completed.' },
  { id: '56', name: 'Battery health percentage', fieldType: 'Number', assetTypes: ['Mobile', 'Laptops'], fieldKey: 'battery_health_percentage', tag: 'Custom', created: 'Dec 13, 2019', updated: 'May 7, 2021', description: 'Current battery health as a percentage.' },
  { id: '57', name: 'Display size', fieldType: 'Text', assetTypes: ['Mobile', 'Laptops'], fieldKey: 'display_size', tag: 'Custom', created: 'Jan 4, 2022', updated: 'Aug 29, 2022', description: 'Screen size in inches.' },
  { id: '58', name: 'Docking station assigned', fieldType: 'Lookup', assetTypes: ['Laptops'], fieldKey: 'docking_station_assigned', tag: 'Custom', created: 'Aug 17, 2022', updated: 'Oct 23, 2022', description: 'The docking station assigned to this laptop.' },
  { id: '59', name: 'Keyboard layout', fieldType: 'Drop-down', assetTypes: ['Laptops'], fieldKey: 'keyboard_layout', tag: 'Custom', created: 'Aug 3, 2020', updated: 'Jan 12, 2021', description: 'Physical keyboard layout (US, UK, etc.).' },
  { id: '60', name: 'Webcam model', fieldType: 'Text', assetTypes: ['Laptops', 'Workstations'], fieldKey: 'webcam_model', tag: 'Custom', created: 'Sep 21, 2020', updated: 'Sep 28, 2020', description: 'Built-in or external webcam model.' },
  { id: '61', name: 'Touchscreen enabled', fieldType: 'Drop-down', assetTypes: ['Laptops'], fieldKey: 'touchscreen_enabled', tag: 'Custom', created: 'Nov 15, 2023', updated: 'Mar 10, 2024', description: 'Whether the device has a touchscreen.' },
  { id: '62', name: 'VPN client installed', fieldType: 'Drop-down', assetTypes: ['Laptops', 'Workstations'], fieldKey: 'vpn_client_installed', tag: 'Custom', created: 'May 11, 2023', updated: 'Jul 6, 2023', description: 'Whether VPN client software is installed.' },
  { id: '63', name: 'Antivirus software', fieldType: 'Text', assetTypes: ['Laptops', 'Workstations'], fieldKey: 'antivirus_software', tag: 'Custom', created: 'Dec 23, 2022', updated: 'Aug 19, 2023', description: 'Antivirus software installed on the device.' },
  { id: '64', name: 'Last antivirus scan', fieldType: 'Date', assetTypes: ['Laptops', 'Workstations'], fieldKey: 'last_antivirus_scan', tag: 'Custom', created: 'Apr 7, 2024', updated: 'Feb 7, 2025', description: 'When antivirus last performed a scan.' },
  { id: '65', name: 'Remote wipe enabled', fieldType: 'Drop-down', assetTypes: ['Mobile', 'Laptops'], fieldKey: 'remote_wipe_enabled', tag: 'Custom', created: 'Sep 24, 2019', updated: 'Jul 30, 2020', description: 'Whether remote wipe capability is enabled.' },

  // CHILDREN FIELDS: WORKSTATIONS
  { id: '66', name: 'GPU model', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'gpu_model', tag: 'Custom', created: 'Nov 8, 2023', updated: 'Dec 25, 2023', description: 'Graphics card model installed.' },
  { id: '67', name: 'GPU memory', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'gpu_memory', tag: 'Custom', created: 'Apr 3, 2022', updated: 'Apr 12, 2023', description: 'Total GPU memory (VRAM).' },
  { id: '68', name: 'Monitor count', fieldType: 'Number', assetTypes: ['Workstations'], fieldKey: 'monitor_count', tag: 'Custom', created: 'Oct 3, 2021', updated: 'Jan 17, 2023', description: 'Number of monitors connected.' },
  { id: '69', name: 'Primary monitor model', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'primary_monitor_model', tag: 'Custom', created: 'Mar 3, 2020', updated: 'Jan 2, 2021', description: 'The primary display monitor model.' },
  { id: '70', name: 'KVM switch assigned', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'kvm_switch_assigned', tag: 'Custom', created: 'Nov 20, 2019', updated: 'Dec 4, 2020', description: 'KVM switch device assigned to this workstation.' },
  { id: '71', name: 'Power supply wattage', fieldType: 'Number', assetTypes: ['Workstations'], fieldKey: 'power_supply_wattage', tag: 'Custom', created: 'Aug 16, 2019', updated: 'Jun 8, 2020', description: 'Power supply wattage rating.' },
  { id: '72', name: 'RAID configuration', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'raid_configuration', tag: 'Custom', created: 'Jan 10, 2022', updated: 'Feb 27, 2022', description: 'RAID array configuration (if applicable).' },
  { id: '73', name: 'Peripheral hub model', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'peripheral_hub_model', tag: 'Custom', created: 'Dec 10, 2022', updated: 'Nov 16, 2023', description: 'USB or peripheral hub connected to the workstation.' },
  { id: '74', name: 'Rack location', fieldType: 'Text', assetTypes: ['Workstations'], fieldKey: 'rack_location', tag: 'Custom', created: 'Apr 16, 2022', updated: 'Feb 17, 2023', description: 'Physical rack location for server-style workstations.' },
  { id: '75', name: 'UPS backup', fieldType: 'Drop-down', assetTypes: ['Workstations'], fieldKey: 'ups_backup', tag: 'Custom', created: 'Apr 13, 2020', updated: 'Jun 15, 2020', description: 'Whether the workstation has UPS backup power.' },

  // CHILDREN FIELDS: LICENSED APPLICATIONS
  { id: '76', name: 'Application name', fieldType: 'Text', assetTypes: ['Licensed applications'], fieldKey: 'application_name', tag: 'Custom', created: 'Jun 27, 2019', updated: 'Feb 3, 2020', description: 'The licensed application name.' },
  { id: '77', name: 'License tier', fieldType: 'Drop-down', assetTypes: ['Licensed applications'], fieldKey: 'license_tier', tag: 'Custom', created: 'Dec 13, 2020', updated: 'Apr 25, 2021', description: 'License tier (e.g., Basic, Professional, Enterprise).' },
  { id: '78', name: 'Activation method', fieldType: 'Drop-down', assetTypes: ['Licensed applications'], fieldKey: 'activation_method', tag: 'Custom', created: 'Oct 23, 2020', updated: 'Feb 13, 2022', description: 'How the license is activated (online, offline, server-based).' },
  { id: '79', name: 'Product key', fieldType: 'Text', assetTypes: ['Licensed applications'], fieldKey: 'product_key', tag: 'Custom', created: 'Feb 6, 2022', updated: 'Apr 22, 2023', description: 'The product key for the application.' },
  { id: '80', name: 'Maintenance window', fieldType: 'Text', assetTypes: ['Licensed applications'], fieldKey: 'maintenance_window', tag: 'Custom', created: 'Aug 6, 2023', updated: 'Jul 14, 2024', description: 'Scheduled maintenance window for the application.' },
  { id: '81', name: 'Auto-update enabled', fieldType: 'Drop-down', assetTypes: ['Licensed applications', 'Operating systems'], fieldKey: 'auto_update_enabled', tag: 'Custom', created: 'Nov 12, 2022', updated: 'Apr 25, 2023', description: 'Whether automatic updates are enabled.' },
  { id: '82', name: 'Install source', fieldType: 'Text', assetTypes: ['Licensed applications'], fieldKey: 'install_source', tag: 'Custom', created: 'Jun 27, 2021', updated: 'May 14, 2022', description: 'Source of the installation package (internal repo, vendor portal, etc.).' },
  { id: '83', name: 'User seat assignment', fieldType: 'Lookup', assetTypes: ['Licensed applications'], fieldKey: 'user_seat_assignment', tag: 'Custom', created: 'Mar 27, 2023', updated: 'Jul 30, 2024', description: 'User assigned to this license seat.' },

  // CHILDREN FIELDS: OPERATING SYSTEMS
  { id: '84', name: 'OS edition', fieldType: 'Drop-down', assetTypes: ['Operating systems'], fieldKey: 'os_edition', tag: 'Custom', created: 'Oct 27, 2023', updated: 'Jan 30, 2024', description: 'Operating system edition (Home, Pro, Enterprise, etc.).' },
  { id: '85', name: 'OS architecture', fieldType: 'Drop-down', assetTypes: ['Operating systems'], fieldKey: 'os_architecture', tag: 'Custom', created: 'Nov 8, 2023', updated: 'Jul 29, 2024', description: 'OS architecture (32-bit, 64-bit, ARM).' },
  { id: '86', name: 'Patch level', fieldType: 'Text', assetTypes: ['Operating systems'], fieldKey: 'patch_level', tag: 'Custom', created: 'Dec 26, 2021', updated: 'May 13, 2023', description: 'Current security patch level or update version.' },
  { id: '87', name: 'Update policy', fieldType: 'Drop-down', assetTypes: ['Operating systems'], fieldKey: 'update_policy', tag: 'Custom', created: 'Jan 15, 2024', updated: 'Jun 26, 2024', description: 'OS update policy (automatic, manual, staged rollout).' },
  { id: '88', name: 'OS install date', fieldType: 'Date', assetTypes: ['Operating systems'], fieldKey: 'os_install_date', tag: 'Custom', created: 'Jul 11, 2021', updated: 'Dec 10, 2022', description: 'When the OS was installed.' },
  { id: '89', name: 'OS license status', fieldType: 'Drop-down', assetTypes: ['Operating systems'], fieldKey: 'os_license_status', tag: 'Custom', created: 'Oct 25, 2023', updated: 'Apr 4, 2024', description: 'OS license activation status.' },
  { id: '90', name: 'Boot mode', fieldType: 'Drop-down', assetTypes: ['Operating systems'], fieldKey: 'boot_mode', tag: 'Custom', created: 'Jan 22, 2021', updated: 'Feb 20, 2021', description: 'System boot mode (UEFI, Legacy BIOS).' },
  { id: '91', name: 'Secure boot enabled', fieldType: 'Drop-down', assetTypes: ['Operating systems'], fieldKey: 'secure_boot_enabled', tag: 'Custom', created: 'Aug 3, 2021', updated: 'Nov 8, 2022', description: 'Whether Secure Boot is enabled.' },
  { id: '92', name: 'TPM version', fieldType: 'Text', assetTypes: ['Operating systems'], fieldKey: 'tpm_version', tag: 'Custom', created: 'Jan 1, 2024', updated: 'Aug 6, 2024', description: 'Trusted Platform Module version.' },
  { id: '93', name: 'Bitlocker enabled', fieldType: 'Drop-down', assetTypes: ['Laptops', 'Workstations'], fieldKey: 'bitlocker_enabled', tag: 'Custom', created: 'Apr 17, 2024', updated: 'Feb 22, 2025', description: 'Whether BitLocker encryption is enabled.' },
  { id: '94', name: 'Security patch status', fieldType: 'Drop-down', assetTypes: ['Mobile', 'Laptops', 'Workstations'], fieldKey: 'security_patch_status', tag: 'Custom', created: 'Jan 27, 2021', updated: 'Nov 1, 2021', description: 'Current security patching status (up-to-date, pending, overdue).' },
]
