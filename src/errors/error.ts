import { ErrorRequestHandler } from "express";

export const handleCustomErrors: ErrorRequestHandler = (
  err,
  req,
  res,
  next,
) => {
  if (err.customErrStatusCode) {
    res.status(err.customErrStatusCode).send({
      msg: err.customErrMsg,
    });
  } else {
    next(err);
  }
};

export const handlePostgresErrors: ErrorRequestHandler = (
  err,
  req,
  res,
  next,
) => {
  if (err.code === "22P02" || err.code === "22007") {
    if (/invalid input syntax/.test(err.message)) {
      res.status(400).send({
        msg: "Error: Invalid data_type provided.",
      });
    }
  } else if (err.code === "23502") {
    res.status(400).send({
      msg: "Error: Malformed request body - You have provided null where values are expected.",
    });
  } else {
    next(err);
  }
};

export const uncaughtErrorDebugger: ErrorRequestHandler = (
  err,
  req,
  res,
  next,
) => {
  console.log(err);
  res.status(500).send({
    msg: "Something went wrong with Server.",
  });
};
