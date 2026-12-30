// Metro 584 · messages-taskNotifications
module.exports = function(H) {
  // F585
  function make585(env) {
    return H.capture(function module584(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["taskNotifications."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {"taskNotifications.title": "任务提醒", "taskNotifications.summary": "系统通知可按任务状态、工作区和会话分别控制", "taskNotifications.completed": "任务完成", "taskNotifications.failed": "任务失败", "taskNotifications.pending": "需要处理", "taskNotifications.inherit": "恢复继承", "taskNotifications.enabled": "已开启", "taskNotifications.disabled": "已关闭", "taskNotifications.hint": "使用应用时也会收到系统通知。关闭通知后，侧栏仍会显示未读状态。"};
      value3["zh-Hans"] = value4;
      const value5 = {"taskNotifications.title": "任務提醒", "taskNotifications.summary": "系統通知可按任務狀態、工作區和會話分別控制", "taskNotifications.completed": "任務完成", "taskNotifications.failed": "任務失敗", "taskNotifications.pending": "需要處理", "taskNotifications.inherit": "恢復繼承", "taskNotifications.enabled": "已開啟", "taskNotifications.disabled": "已關閉", "taskNotifications.hint": "使用應用程式時也會收到系統通知。關閉通知後，側欄仍會顯示未讀狀態。"};
      value3["zh-Hant"] = value5;
      const value6 = {"taskNotifications.title": "Task notifications", "taskNotifications.summary": "Control system alerts by task state, workspace, and chat", "taskNotifications.completed": "Task completed", "taskNotifications.failed": "Task failed", "taskNotifications.pending": "Needs attention", "taskNotifications.inherit": "Restore inheritance", "taskNotifications.enabled": "On", "taskNotifications.disabled": "Off", "taskNotifications.hint": "System notifications also appear while the app is open. Turning them off keeps unread indicators in the sidebar."};
      value3.en = value6;
      const value7 = {"taskNotifications.title": "タスク通知", "taskNotifications.summary": "タスク状態、ワークスペース、会話ごとにシステム通知を設定", "taskNotifications.completed": "タスク完了", "taskNotifications.failed": "タスク失敗", "taskNotifications.pending": "対応が必要", "taskNotifications.inherit": "継承に戻す", "taskNotifications.enabled": "オン", "taskNotifications.disabled": "オフ", "taskNotifications.hint": "システム通知を切っても、サイドバーの未読状態は残ります。"};
      value3.ja = value7;
      const value8 = {"taskNotifications.title": "작업 알림", "taskNotifications.summary": "작업 상태, 작업 공간, 대화별 시스템 알림을 설정합니다", "taskNotifications.completed": "작업 완료", "taskNotifications.failed": "작업 실패", "taskNotifications.pending": "처리 필요", "taskNotifications.inherit": "상속으로 복원", "taskNotifications.enabled": "켜짐", "taskNotifications.disabled": "꺼짐", "taskNotifications.hint": "시스템 알림을 꺼도 사이드바의 읽지 않음 상태는 유지됩니다."};
      value3.ko = value8;
      const value9 = {"taskNotifications.title": "Aufgabenbenachrichtigungen", "taskNotifications.summary": "Systemhinweise nach Status, Arbeitsbereich und Chat steuern", "taskNotifications.completed": "Aufgabe abgeschlossen", "taskNotifications.failed": "Aufgabe fehlgeschlagen", "taskNotifications.pending": "Aufmerksamkeit erforderlich", "taskNotifications.inherit": "Vererbung wiederherstellen", "taskNotifications.enabled": "Ein", "taskNotifications.disabled": "Aus", "taskNotifications.hint": "Auch bei deaktivierten Systembenachrichtigungen bleiben ungelesene Zustände in der Seitenleiste erhalten."};
      value3.de = value9;
      const value10 = {"taskNotifications.title": "Notificaciones de tareas", "taskNotifications.summary": "Controla los avisos por estado, espacio de trabajo y chat", "taskNotifications.completed": "Tarea completada", "taskNotifications.failed": "Tarea fallida", "taskNotifications.pending": "Requiere atención", "taskNotifications.inherit": "Restaurar herencia", "taskNotifications.enabled": "Activadas", "taskNotifications.disabled": "Desactivadas", "taskNotifications.hint": "Aunque desactives los avisos del sistema, los estados sin leer permanecen en la barra lateral."};
      value3.es = value10;
      const value11 = {"taskNotifications.title": "Notifications de tâches", "taskNotifications.summary": "Contrôlez les alertes par état, espace de travail et conversation", "taskNotifications.completed": "Tâche terminée", "taskNotifications.failed": "Tâche échouée", "taskNotifications.pending": "Action requise", "taskNotifications.inherit": "Rétablir l’héritage", "taskNotifications.enabled": "Activées", "taskNotifications.disabled": "Désactivées", "taskNotifications.hint": "Même sans notifications système, les états non lus restent dans la barre latérale."};
      value3.fr = value11;
      const value12 = {"taskNotifications.title": "Notificações de tarefas", "taskNotifications.summary": "Controle alertas por estado, espaço de trabalho e conversa", "taskNotifications.completed": "Tarefa concluída", "taskNotifications.failed": "Tarefa falhou", "taskNotifications.pending": "Requer atenção", "taskNotifications.inherit": "Restaurar herança", "taskNotifications.enabled": "Ativadas", "taskNotifications.disabled": "Desativadas", "taskNotifications.hint": "Mesmo com os alertas do sistema desligados, os estados não lidos continuam na barra lateral."};
      value3.pt = value12;
      const value13 = {"taskNotifications.title": "Уведомления о задачах", "taskNotifications.summary": "Настройте уведомления по статусу, рабочему пространству и чату", "taskNotifications.completed": "Задача завершена", "taskNotifications.failed": "Сбой задачи", "taskNotifications.pending": "Требуется действие", "taskNotifications.inherit": "Восстановить наследование", "taskNotifications.enabled": "Включено", "taskNotifications.disabled": "Выключено", "taskNotifications.hint": "Даже без системных уведомлений непрочитанные состояния останутся в боковой панели."};
      value3.ru = value13;
      const value14 = {"taskNotifications.title": "Görev bildirimleri", "taskNotifications.summary": "Sistem uyarılarını duruma, çalışma alanına ve sohbete göre yönetin", "taskNotifications.completed": "Görev tamamlandı", "taskNotifications.failed": "Görev başarısız", "taskNotifications.pending": "İlgilenmeniz gerekiyor", "taskNotifications.inherit": "Devralmayı geri yükle", "taskNotifications.enabled": "Açık", "taskNotifications.disabled": "Kapalı", "taskNotifications.hint": "Sistem uyarılarını kapatsanız da okunmamış durumlar kenar çubuğunda kalır."};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make585(void 0);
};
