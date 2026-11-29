package com.drumbeatrepo.sequencer

import io.circe.Decoder

opaque type AudioFilename = String

object AudioFilename:
  private val segment = """[^.\s\\/:"*?<>|][^.\\/:"*?<>|]*"""
  private val extension = "(mp3|wav)"

  private val pattern =
    raw"""($segment/)*$segment\.$extension""".r

  def from(value: String): Either[String, AudioFilename] =
    Either.cond(pattern.matches(value), value, "Invalid audio file path")

  def apply(value: String): AudioFilename = value

  extension (filename: AudioFilename) def value: String = filename

  given Decoder[AudioFilename] =
    Decoder.decodeString.emap(from)
