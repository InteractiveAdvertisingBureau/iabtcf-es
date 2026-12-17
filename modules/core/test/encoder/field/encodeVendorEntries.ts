import {IntEncoder, BooleanEncoder} from '../../../src/encoder/field';
import {BitLength} from '../../../src/encoder';

export const MAX_VENDOR_ID = 65535;

export type VendorEntry = [vendorId: number] | [startVendorId: number, endVendorId: number];

const encodeVendorEntry = (entry: VendorEntry): string =>
  BooleanEncoder.encode(entry.length === 2) + entry.map((id: number): string => IntEncoder.encode(id, BitLength.vendorId)).join('');

export const encodeVendorEntries = (entries: VendorEntry[]): string =>
  IntEncoder.encode(entries.length, BitLength.numEntries) + entries.map(encodeVendorEntry).join('');
