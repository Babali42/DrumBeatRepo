package com.drumbeatrepo

import scala.scalajs.js
import scala.scalajs.js.annotation.JSGlobal

@js.native
@JSGlobal("crypto")
object BrowserCrypto extends js.Object:
  def randomUUID(): String = js.native

trait UUIDGenerator:
  def generate(): String

object BrowserUUIDGenerator extends UUIDGenerator:
  override def generate(): String =
    BrowserCrypto.randomUUID()

object TestUUIDGenerator extends UUIDGenerator:
  override def generate(): String = "123456";
