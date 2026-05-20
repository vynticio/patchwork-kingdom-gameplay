import React from 'react'
import { useCurrentFrame, interpolate, useVideoConfig } from 'remotion'
import { SkyLayer, BuildingLayer, CrowdLayer, ForegroundLayer } from '../layers'
import { SCENE_CONFIGS } from '../sceneConfig'

export function GreatSocietyScene() {
  const { width, height } = useVideoConfig()
  const frame = useCurrentFrame()
  const cfg = SCENE_CONFIGS['E_GREAT_SOCIETY']
  const cameraX = interpolate(frame % cfg.totalFrames, [0, cfg.totalFrames], [0, 800])

  return (
    <svg width={width} height={height} xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'hidden', display: 'block' }}>
      <SkyLayer        translateX={-cameraX * cfg.layers.sky.speed}        skyColor={cfg.skyColor} groundColor={cfg.groundColor} width={width} height={height} />
      <BuildingLayer   translateX={-cameraX * cfg.layers.farBg.speed}      eraId="E_GREAT_SOCIETY" width={width} height={height} layer="far" />
      <BuildingLayer   translateX={-cameraX * cfg.layers.midGround.speed}  eraId="E_GREAT_SOCIETY" width={width} height={height} layer="mid" />
      <CrowdLayer      translateX={-cameraX * cfg.layers.midGround.speed}  eraId="E_GREAT_SOCIETY" width={width} height={height} />
      <ForegroundLayer translateX={-cameraX * cfg.layers.foreground.speed} eraId="E_GREAT_SOCIETY" width={width} height={height} />
    </svg>
  )
}
