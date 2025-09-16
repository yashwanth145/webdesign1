"use server";
import mysql from "mysql2/promise";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "URSAMINOR",
  database: "bankusers",
};

// ✅ Payment function
export async function processPayment(formData) {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    await connection.beginTransaction(); // start transaction

    const { recipient, accountNumber, amount, userEmail } = formData;

    if (!recipient || !accountNumber || !amount) {
      throw new Error("Please fill in all required fields.");
    }
    const transferAmount = Number(amount);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      throw new Error("Please enter a valid amount (e.g., 100.00).");
    }

    // ✅ Get sender
    const [senderRows] = await connection.execute(
      "SELECT money FROM accounts WHERE email = ?",
      [userEmail]
    );
    if (senderRows.length === 0) throw new Error("Sender not found.");
    const sender = senderRows[0];
    const currentBalance = Number(sender.money) || 0;
    if (currentBalance < transferAmount) {
      throw new Error("Insufficient funds in account.");
    }

    // ✅ Get recipient
    const [recipientRows] = await connection.execute(
      "SELECT email, money FROM accounts WHERE accountNumber = ?",
      [accountNumber]
    );
    if (recipientRows.length === 0)
      throw new Error("Recipient account not found.");
    const recipientData = recipientRows[0];

    // ✅ Update balances
    const newSenderBalance = (currentBalance - transferAmount).toFixed(2);
    await connection.execute(
      "UPDATE accounts SET money = ? WHERE email = ?",
      [Number(newSenderBalance), userEmail]
    );

    const newRecipientBalance = (
      Number(recipientData.money || 0) + transferAmount
    ).toFixed(2);
    await connection.execute(
      "UPDATE accounts SET money = ? WHERE email = ?",
      [Number(newRecipientBalance), recipientData.email]
    );

    // ✅ Transaction ID
    const transactionId =
      "TXN" + Math.random().toString(10).substring(2, 7).toUpperCase();

    const cardUsed = "";

    // ✅ Insert debit (sender)
    await connection.execute(
      "INSERT INTO transactions (transaction_id, sender, receiver, money, card_used, transaction_type, date_time, status) VALUES (?, ?, ?, ?, ?, ?, NOW(), ?)",
      [
        transactionId,
        userEmail,
        recipientData.email,
        transferAmount.toFixed(2),
        cardUsed,
        "debit", // ENUM value
        "success",
      ]
    );

    // ✅ Insert credit (recipient)
    await connection.execute(
      "INSERT INTO transactions (transaction_id, sender, receiver, money, card_used, transaction_type, date_time, status) VALUES (?, ?, ?, ?, ?, ?, NOW(), ?)",
      [
        transactionId,
        userEmail,
        recipientData.email,
        transferAmount.toFixed(2),
        cardUsed,
        "credit", // ENUM value
        "success",
      ]
    );

    await connection.commit(); // commit all
    return { success: true, message: `Transfer completed! ID: ${transactionId}` };
  } catch (err) {
    if (connection) await connection.rollback(); // rollback on error
    throw new Error(err.message);
  } finally {
    if (connection) await connection.end();
  }
}

// ✅ Fetch transactions for a user
export async function getUserTransactions(userEmail) {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      "SELECT * FROM transactions WHERE sender = ? OR receiver = ? ORDER BY date_time DESC",
      [userEmail, userEmail]
    );
    return rows;
  } catch (err) {
    throw new Error(err.message);
  } finally {
    if (connection) await connection.end();
  }
}

// ✅ Fetch bills for a user
export async function getUserBills(userEmail) {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      "SELECT * FROM bills WHERE email = ? ORDER BY due_date ASC",
      [userEmail]
    );
    return rows;
  } catch (err) {
    throw new Error(err.message);
  } finally {
    if (connection) await connection.end();
  }
}
