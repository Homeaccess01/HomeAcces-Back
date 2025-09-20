import { ObjectId } from 'bson';

export function validateObjectId(paramName = 'id') {
    console.log('validateObjectId middleware for param:', paramName);
  return (req, res, next) => {
    const v = req.params?.[paramName];
    if (typeof v !== 'string' || !ObjectId.isValid(v)) {
      return res.status(400).json({ message: `Invalid ${paramName}: must be a 24-char hex ObjectId` });
    }
    req[`${paramName}Obj`] = new ObjectId(v);
    next();
  };
}
