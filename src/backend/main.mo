import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import List "mo:core/List";
import Principal "mo:core/Principal";

actor {
  type Message = {
    name : Text;
    email : Text;
    text : Text;
  };

  let messages = List.empty<Message>();

  public shared ({ caller }) func submitForm(name : Text, email : Text, text : Text) : async () {
    let message : Message = {
      name;
      email;
      text;
    };
    messages.add(message);
  };

  public query ({ caller }) func getMessages(admin : Principal) : async [Message] {
    if (admin.toText() != "zg5lp-2iaaa-aaaam-abxvq-cai") {
      Runtime.trap("Unauthorized access. Only admin can retrieve messages.");
    };
    messages.toArray();
  };
};
