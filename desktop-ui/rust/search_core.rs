#![no_std]
// A packed view over JavaScript-owned WebAssembly.Memory. Offsets index the
// shared UTF-16 buffer. Separate exact checks prevent matches across fields.
use core::slice;

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! { core::arch::wasm32::unreachable() }

#[repr(C)]
pub struct Entry {
    start: u32,
    split: u32,
    end: u32,
    hit: u32,
    letters: u64,
    pairs: u64,
}

// These two masks only reject impossible matches. Collisions always fall
// through to a full code-unit comparison, including unpaired surrogates.
fn masks(s: &[u16]) -> (u64, u64) {
    let mut letters=0;
    let mut pairs=0;
    for (i,&ch) in s.iter().enumerate() {
        let c=ch as u32;
        letters |= 1u64 << ((c ^ (c>>6)) & 63);
        if i>0 {
            let v=(s[i-1] as u32)*131+c;
            pairs |= 1u64 << ((v ^ (v>>6) ^ (v>>12)) & 63);
        }
    }
    (letters,pairs)
}

// Safety: the wrapper reserves aligned nonoverlapping regions beyond the
// initial memory. Each entry is 32 bytes. Only JS-provided catalog metadata
// is read, and no caller pointers are retained between calls.
#[no_mangle]
pub unsafe extern "C" fn index(rows: *mut Entry, n: usize, data: *const u16, len: usize) {
    let text=slice::from_raw_parts(data,len);
    for row in slice::from_raw_parts_mut(rows,n) {
        (row.letters,row.pairs)=masks(&text[row.start as usize..row.end as usize]);
    }
}

#[inline]
fn contains(text: &[u16], needle: &[u16]) -> bool {
    text.windows(needle.len()).any(|w| w[0]==needle[0] && w==needle)
}

// Safety: same buffer contract as index(), plus a nonempty query and
// 80 u32 output slots. Iterate in server order, merging body hits in place.
#[no_mangle]
pub unsafe extern "C" fn find(rows: *const Entry, n: usize, data: *const u16, len: usize,
                              query: *const u16, width: usize, output: *mut u32) -> usize {
    if width==0 { return 0; }
    let text=slice::from_raw_parts(data,len);
    let q=slice::from_raw_parts(query,width);
    let out=slice::from_raw_parts_mut(output,80);
    let (letters,pairs)=masks(q);
    let mut count=0;
    for (i,row) in slice::from_raw_parts(rows,n).iter().enumerate() {
        if row.hit==0 {
            if row.letters & letters != letters || row.pairs & pairs != pairs { continue; }
            let split=row.split as usize;
            if !contains(&text[row.start as usize..split],q) &&
               !contains(&text[split..row.end as usize],q) { continue; }
        }
        out[count]=i as u32;
        count+=1;
        if count==out.len() { break; }
    }
    count
}
