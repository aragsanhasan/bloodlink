export const meta = {
  "name": "BloodLink",
  "tagline": "Match blood requests with compatible donors.",
  "singular": "record",
  "plural": "Records",
  "fields": [
    {
      "key": "person",
      "label": "Name",
      "type": "text"
    },
    {
      "key": "role",
      "label": "Role",
      "type": "choice",
      "options": [
        "donor",
        "request"
      ]
    },
    {
      "key": "group",
      "label": "Blood group",
      "type": "choice",
      "options": [
        "O-",
        "O+",
        "A-",
        "A+",
        "B-",
        "B+",
        "AB-",
        "AB+"
      ]
    },
    {
      "key": "city",
      "label": "City",
      "type": "text"
    },
    {
      "key": "on",
      "label": "Last donation / needed by",
      "type": "date"
    }
  ]
};
