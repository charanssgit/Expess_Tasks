const roleCheck = (roles) => {
  return (req, res, next) => {
    const role = req.body.role || req.query.role;
    if (!role) {
      return res.status(400).json({ message: "Specify your Role" });      //if there is no role given 
    }
    if (!roles.includes(role)) {
      return res.status(403).json({ message: "Access Denied" });          // if the role given is not in the list of roles allowed
    }
    next();
  };
};

module.exports = roleCheck;