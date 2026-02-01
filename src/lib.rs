mod another_lib;

fn outsider() {
    another_lib::another_mod::another_fn();
    println!("outside output");
}

pub mod learning_rust {
    use std::fmt;

    mod top_level {
        pub fn hi_there() {
            println!("Hi There");
        }

        pub mod low_level {
            pub fn hello_world() {
                println!("Hello world");
            }
        }
    }
    pub trait Log {
        fn display_info(&self);
        fn alert_something(&self) {
            println!("Default Alert")
        }
    }
    #[derive(Debug)]
    pub enum PersonId {
        Passport(String),
        IdentityCard(u32, u32, u32),
    }

    impl fmt::Display for PersonId {
        fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
            match self {
                PersonId::Passport(x) => {
                    write!(f, "{}", x)
                }
                PersonId::IdentityCard(x, y, z) => {
                    write!(f, "{} {} {}", x, y, z)
                }
            }
        }
    }
    pub struct Person {
        name: String,
        last_name: String,
        age: u32,
        id: PersonId,
    }

    pub struct Animal(pub String);

    impl Log for Animal {
        fn display_info(&self) {
            println!("{}", self.0)
        }
        fn alert_something(&self) {
            println!("Aminal Alert")
        }
    }
    impl Log for Person {
        fn display_info(&self) {
            // absolute path
            // crate::learning_rust::top_level::low_level::hello_world();
            // top_level::hi_there();
            super::outsider();
            // "{}-{}-{}-{:?}"
            println!("{}-{}-{}-{}", self.name, self.last_name, self.age, self.id)
        }
    }
    impl Person {
        pub fn some_function() {
            println!("some_function");
        }
        pub fn display_age(self: &Self) {
            println!("current age: {}", self.age)
        }
        pub fn change_age(&mut self, new_age: u32) {
            self.age = new_age;
        }
        pub fn new() -> Person {
            Person {
                name: "Alexsandra".to_string(),
                last_name: "Plankevich".to_string(),
                age: 23,
                id: PersonId::Passport("G67589979".to_string()),
            }
        }
    }

    // impl makes the compiler determine type at the compile
    pub fn log_info(val: impl Log) {
        val.alert_something();
    }

    // dyn says that function should perform dynamic dispatch
    // decision of excatly which function to call at the runtime
    pub fn log_info_2(val: &dyn Log) {
        val.alert_something();
    }
}
