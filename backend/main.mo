import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  let descriptions = Map.empty<Principal, Text>();

  public shared ({ caller }) func saveDescription(description : Text) : async () {
    descriptions.add(caller, description);
  };

  public query ({ caller }) func getDescription() : async Text {
    switch (descriptions.get(caller)) {
      case (null) { Runtime.trap("No description found for caller") };
      case (?description) { description };
    };
  };
};
