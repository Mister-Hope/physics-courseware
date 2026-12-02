<!-- 4.1 第 11 页：一个周期里电场组（E、q）与磁场组（B、i）的对应关系，用文字卡片替换教辅那张高密度的关系图 -->
<template>
  <div class="couple">
    <div v-click="1" class="panel panel-electric">
      <div class="panel-head">
        <span class="panel-tag">电场</span>
        <span class="panel-where">电容器两板间</span>
      </div>
      <div class="qty">
        <span class="qty-sym"><Latex tex="E" /></span>
        <span class="qty-name">板间场强</span>
      </div>
      <div class="qty">
        <span class="qty-sym"><Latex tex="q" /></span>
        <span class="qty-name">极板带电荷量</span>
      </div>
      <div class="link">
        <Latex tex="E \propto q" />
        <span class="link-note">同增同减</span>
      </div>
    </div>
    <div v-click="3" class="flow">
      <div class="flow-item">
        <span class="flow-label">放电</span>
        <span class="flow-arrow flow-arrow--right"></span>
      </div>
      <div class="flow-item">
        <span class="flow-label">充电</span>
        <span class="flow-arrow flow-arrow--left"></span>
      </div>
    </div>
    <div v-click="2" class="panel panel-magnetic">
      <div class="panel-head">
        <span class="panel-tag">磁场</span>
        <span class="panel-where">线圈中</span>
      </div>
      <div class="qty">
        <span class="qty-sym"><Latex tex="B" /></span>
        <span class="qty-name">磁感应强度</span>
      </div>
      <div class="qty">
        <span class="qty-sym"><Latex tex="i" /></span>
        <span class="qty-name">电路中的电流</span>
      </div>
      <div class="link">
        <Latex tex="B \propto i" />
        <span class="link-note">同增同减</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.couple {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 5.6rem minmax(0, 1fr);
  gap: 1rem;
  align-items: stretch;

  width: 100%;
}

.panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  padding: 1rem 1.15rem 1.1rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-lg);

  background: var(--c-surface);
}

.panel-electric {
  border-color: var(--c-border-glow);
}

.panel-head {
  display: flex;
  gap: 0.6rem;
  align-items: baseline;

  margin-bottom: 0.15rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--c-border);
}

.panel-tag {
  font-weight: 700;
  font-size: 1.15rem;
  letter-spacing: 0.08em;
}

.panel-electric .panel-tag {
  color: var(--c-accent);
}

.panel-magnetic .panel-tag {
  color: var(--c-accent-2);
}

.panel-where {
  color: var(--c-text-dim);
  font-size: 0.82rem;
}

.qty {
  display: flex;
  gap: 0.7rem;
  align-items: center;
  font-size: 1.05rem;
}

.qty-sym {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 2.1rem;

  color: var(--c-text);

  font-size: 1.12rem;
}

.qty-name {
  color: var(--c-text);
}

.link {
  display: flex;
  gap: 0.7rem;
  align-items: center;

  margin-top: 0.2rem;
  padding: 0.45rem 0.8rem;
  border-radius: var(--radius-md);

  background: var(--c-surface-solid);
}

.panel-electric .link {
  color: var(--c-accent);
}

.panel-magnetic .link {
  color: var(--c-accent-2);
}

.link-note {
  color: var(--c-text-dim);
  font-size: 0.82rem;
}

.flow {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  align-items: center;
  justify-content: center;
}

.flow-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  align-items: center;

  width: 100%;
}

.flow-label {
  color: var(--c-text-dim);
  font-size: 0.82rem;
  letter-spacing: 0.06em;
}

.flow-arrow {
  position: relative;

  display: block;

  width: 84%;
  height: 0;
  border-top: 1.5px solid var(--c-text-dim);
}

.flow-arrow::after {
  content: "";

  position: absolute;
  top: -5px;

  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
}

.flow-arrow--right::after {
  right: -1px;
  border-left: 8px solid var(--c-text-dim);
}

.flow-arrow--left::after {
  left: -1px;
  border-right: 8px solid var(--c-text-dim);
}
</style>
