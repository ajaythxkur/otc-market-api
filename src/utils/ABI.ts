export const ABI = {
  "address": "0x80c3d91f8c072fb9b573e29742ff37b103b7c67a984f22a44478c2b63b6c67c5",
  "name": "premarket",
  "friends": [],
  "exposed_functions": [
    {
      "name": "cancel_offer",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "&signer",
        "u64"
      ],
      "return": []
    },
    {
      "name": "cancel_order",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "&signer",
        "address",
        "u64"
      ],
      "return": []
    },
    {
      "name": "claim_order",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "&signer",
        "address",
        "u64"
      ],
      "return": []
    },
    {
      "name": "create_config",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [],
      "params": [
        "&signer",
        "address",
        "u64",
        "u64"
      ],
      "return": []
    },
    {
      "name": "create_offer",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "&signer",
        "u64",
        "u64",
        "u64",
        "bool",
        "bool"
      ],
      "return": []
    },
    {
      "name": "create_order",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "&signer",
        "address",
        "u64",
        "u64"
      ],
      "return": []
    },
    {
      "name": "create_token",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [],
      "params": [
        "&signer",
        "0x1::string::String",
        "0x1::string::String",
        "0x1::string::String",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<0x1::string::String>"
      ],
      "return": []
    },
    {
      "name": "get_offer_object",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "address",
        "u64"
      ],
      "return": [
        "0x1::object::Object<0x80c3d91f8c072fb9b573e29742ff37b103b7c67a984f22a44478c2b63b6c67c5::premarket::Offer<T0>>"
      ]
    },
    {
      "name": "get_offer_object_address",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [],
      "params": [
        "address",
        "u64"
      ],
      "return": [
        "address"
      ]
    },
    {
      "name": "get_order_object",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "address",
        "u64"
      ],
      "return": [
        "0x1::object::Object<0x80c3d91f8c072fb9b573e29742ff37b103b7c67a984f22a44478c2b63b6c67c5::premarket::Order<T0>>"
      ]
    },
    {
      "name": "get_order_object_address",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [],
      "params": [
        "address",
        "u64"
      ],
      "return": [
        "address"
      ]
    },
    {
      "name": "get_token",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [],
      "params": [
        "u64"
      ],
      "return": [
        "u64",
        "0x1::string::String",
        "0x1::string::String",
        "0x1::string::String",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<0x1::string::String>",
        "u64",
        "0x1::option::Option<u64>",
        "u64",
        "0x1::option::Option<0x1::object::Object<0x1::fungible_asset::Metadata>>"
      ]
    },
    {
      "name": "get_token_object",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [],
      "params": [
        "u64"
      ],
      "return": [
        "0x1::object::Object<0x80c3d91f8c072fb9b573e29742ff37b103b7c67a984f22a44478c2b63b6c67c5::premarket::Token>"
      ]
    },
    {
      "name": "get_token_object_address",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [],
      "params": [
        "u64"
      ],
      "return": [
        "address"
      ]
    },
    {
      "name": "has_offer",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "address",
        "u64"
      ],
      "return": [
        "bool"
      ]
    },
    {
      "name": "has_order",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "address",
        "u64"
      ],
      "return": [
        "bool"
      ]
    },
    {
      "name": "has_token",
      "visibility": "public",
      "is_entry": false,
      "is_view": true,
      "generic_type_params": [],
      "params": [
        "u64"
      ],
      "return": [
        "bool"
      ]
    },
    {
      "name": "settle_order",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "params": [
        "&signer",
        "address",
        "u64"
      ],
      "return": []
    },
    {
      "name": "ten_to_the_power_of",
      "visibility": "public",
      "is_entry": false,
      "is_view": false,
      "generic_type_params": [],
      "params": [
        "u8"
      ],
      "return": [
        "u64"
      ]
    },
    {
      "name": "update_config",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [],
      "params": [
        "&signer",
        "0x1::option::Option<address>",
        "0x1::option::Option<u64>",
        "0x1::option::Option<u64>"
      ],
      "return": []
    },
    {
      "name": "update_token",
      "visibility": "public",
      "is_entry": true,
      "is_view": false,
      "generic_type_params": [],
      "params": [
        "&signer",
        "u64",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<0x1::string::String>",
        "0x1::option::Option<u64>",
        "0x1::option::Option<0x1::object::Object<0x1::fungible_asset::Metadata>>",
        "0x1::option::Option<u64>"
      ],
      "return": []
    }
  ],
  "structs": [
    {
      "name": "Controller",
      "is_native": false,
      "is_event": false,
      "abilities": [
        "key"
      ],
      "generic_type_params": [],
      "fields": [
        {
          "name": "fee_wallet",
          "type": "address"
        },
        {
          "name": "fee_settle",
          "type": "u64"
        },
        {
          "name": "fee_cancel",
          "type": "u64"
        },
        {
          "name": "token_counter",
          "type": "u64"
        },
        {
          "name": "offer_counter",
          "type": "u64"
        },
        {
          "name": "order_counter",
          "type": "u64"
        }
      ]
    },
    {
      "name": "Offer",
      "is_native": false,
      "is_event": false,
      "abilities": [
        "key"
      ],
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "fields": [
        {
          "name": "id",
          "type": "u64"
        },
        {
          "name": "token_id",
          "type": "u64"
        },
        {
          "name": "price",
          "type": "u64"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "status",
          "type": "u64"
        },
        {
          "name": "offer_type",
          "type": "bool"
        },
        {
          "name": "filled_amount",
          "type": "u64"
        },
        {
          "name": "is_full_match",
          "type": "bool"
        },
        {
          "name": "owner",
          "type": "address"
        },
        {
          "name": "escrow_coin",
          "type": "0x1::coin::Coin<T0>"
        }
      ]
    },
    {
      "name": "Order",
      "is_native": false,
      "is_event": false,
      "abilities": [
        "key"
      ],
      "generic_type_params": [
        {
          "constraints": []
        }
      ],
      "fields": [
        {
          "name": "id",
          "type": "u64"
        },
        {
          "name": "offer_id",
          "type": "u64"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "status",
          "type": "u64"
        },
        {
          "name": "order_type",
          "type": "bool"
        },
        {
          "name": "buyer",
          "type": "address"
        },
        {
          "name": "seller",
          "type": "address"
        },
        {
          "name": "escrow_coin",
          "type": "0x1::coin::Coin<T0>"
        }
      ]
    },
    {
      "name": "Token",
      "is_native": false,
      "is_event": false,
      "abilities": [
        "key"
      ],
      "generic_type_params": [],
      "fields": [
        {
          "name": "id",
          "type": "u64"
        },
        {
          "name": "name",
          "type": "0x1::string::String"
        },
        {
          "name": "logo",
          "type": "0x1::string::String"
        },
        {
          "name": "symbol",
          "type": "0x1::string::String"
        },
        {
          "name": "website",
          "type": "0x1::option::Option<0x1::string::String>"
        },
        {
          "name": "twitter",
          "type": "0x1::option::Option<0x1::string::String>"
        },
        {
          "name": "settle_duration",
          "type": "u64"
        },
        {
          "name": "settle_time",
          "type": "0x1::option::Option<u64>"
        },
        {
          "name": "status",
          "type": "u64"
        },
        {
          "name": "fungible_asset",
          "type": "0x1::option::Option<0x1::object::Object<0x1::fungible_asset::Metadata>>"
        }
      ]
    }
  ]
}