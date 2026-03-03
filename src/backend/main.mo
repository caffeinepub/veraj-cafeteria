import Time "mo:core/Time";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  module MenuItem {
    public func compareByCategoryThenName(a : MenuItem, b : MenuItem) : Order.Order {
      switch (Text.compare(a.category, b.category)) {
        case (#equal) { Text.compare(a.name, b.name) };
        case (order) { order };
      };
    };
  };

  type MenuItem = {
    name : Text;
    category : Text;
    description : Text;
    price : Nat;
    vegetarian : Bool;
  };

  let menuItems = Map.empty<Text, MenuItem>();

  type Review = {
    reviewerName : Text;
    rating : Nat8;
    comment : Text;
    date : Time.Time;
  };

  module Review {
    public func compareByDateDescending(a : Review, b : Review) : Order.Order {
      Int.compare(b.date, a.date);
    };
  };

  let reviews = Map.empty<Nat, Review>();
  var nextReviewId = 0;

  type ContactForm = {
    name : Text;
    contact : Text;
    message : Text;
  };

  let contactForms = Map.empty<Nat, ContactForm>();
  var nextContactFormId = 0;

  public shared ({ caller }) func addMenuItem(name : Text, category : Text, description : Text, price : Nat, vegetarian : Bool) : async () {
    let menuItem = {
      name;
      category;
      description;
      price;
      vegetarian;
    };
    menuItems.add(name, menuItem);
  };

  public query ({ caller }) func getMenuItem(name : Text) : async MenuItem {
    switch (menuItems.get(name)) {
      case (null) {
        Runtime.trap("Item not found: " # name);
      };
      case (?item) { item };
    };
  };

  public query ({ caller }) func getMenuItems() : async [MenuItem] {
    menuItems.values().toArray().sort(MenuItem.compareByCategoryThenName);
  };

  public query ({ caller }) func getMenuItemsByCategory(category : Text) : async [MenuItem] {
    menuItems.values().toArray().filter(func(item) { item.category == category });
  };

  public shared ({ caller }) func addReview(reviewerName : Text, rating : Nat8, comment : Text) : async () {
    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };
    let review = {
      reviewerName;
      rating;
      comment;
      date = Time.now();
    };
    reviews.add(nextReviewId, review);
    nextReviewId += 1;
  };

  public query ({ caller }) func getReviews() : async [Review] {
    reviews.values().toArray().sort(Review.compareByDateDescending);
  };

  public shared ({ caller }) func submitContactForm(name : Text, contact : Text, message : Text) : async () {
    let contactForm = {
      name;
      contact;
      message;
    };
    contactForms.add(nextContactFormId, contactForm);
    nextContactFormId += 1;
  };
};
