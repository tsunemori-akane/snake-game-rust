fn main() {
    let c = &&100;

    println!("Value of c: {}", c);
    println!("Address of c: {:p}", c);
    println!("Address of *c: {:p}", *c);
    println!("Value of **c: {}", **c);

    // This is what you asked about:
    println!("Address of **c: {:p}", &(**c));

    // For comparison, let's also look at a variable:
    let val = 100;
    println!("Address of val: {:p}", &val);
}

//  ╭───────────────────────────────────────────────────────────────────────╮
//  │ ✓  Shell cd /Users/cal/blockChain/snake_rust && rustc test_ref.rs &…  │
//  │                                                                       │
//  │    Value of c: 100                                                    │
//  │    Address of c: 0x10a26b060                                          │
//  │    Address of *c: 0x10a264c34                                         │
//  │    Value of **c: 100                                                  │
//  │    Address of **c: 0x10a264c34                                        │
//  │    Address of val: 0x7ff7b5cdbb34                                     │
