.class public final Lcom/dsh/mobile/StatusWidgetProvider;
.super Landroid/appwidget/AppWidgetProvider;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/StatusWidgetProvider$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/StatusWidgetProvider$Companion;

.field public static final KEY_DISCONNECTED_AT:Ljava/lang/String; = "disconnectedAt"

.field public static final KEY_DISCONNECT_WORD:Ljava/lang/String; = "disconnectWord"

.field public static final KEY_PENDING:Ljava/lang/String; = "pending"

.field public static final KEY_REVIEW:Ljava/lang/String; = "reviewLine"

.field public static final KEY_RUNNING:Ljava/lang/String; = "running"

.field public static final KEY_TARGET_DEVICE:Ljava/lang/String; = "targetDevice"

.field public static final KEY_TARGET_SESSION:Ljava/lang/String; = "targetSession"

.field public static final KEY_TOP:Ljava/lang/String; = "topTitle"

.field public static final KEY_UPDATED:Ljava/lang/String; = "updatedAt"

.field public static final PREFS:Ljava/lang/String; = "dsh_widget_status"

.field private static final TAG:Ljava/lang/String; = "DSH-Widget"

.field private static final WIDGET_CLICK_REQUEST_CODE:I = 0x4b3


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/StatusWidgetProvider$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/StatusWidgetProvider;->Companion:Lcom/dsh/mobile/StatusWidgetProvider$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    array-length p0, p3

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    sget-object p0, Lcom/dsh/mobile/StatusWidgetProvider;->Companion:Lcom/dsh/mobile/StatusWidgetProvider$Companion;

    .line 14
    .line 15
    invoke-static {p0, p1}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;->access$buildViews(Lcom/dsh/mobile/StatusWidgetProvider$Companion;Landroid/content/Context;)Landroid/widget/RemoteViews;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    array-length p1, p3

    .line 20
    const/4 v0, 0x0

    .line 21
    :goto_0
    if-ge v0, p1, :cond_0

    .line 22
    .line 23
    aget v1, p3, v0

    .line 24
    .line 25
    :try_start_0
    invoke-virtual {p2, v1, p0}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    .line 27
    .line 28
    goto :goto_1

    .line 29
    :catchall_0
    move-exception v1

    .line 30
    invoke-virtual {v1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    const-string v2, "onUpdate failed: "

    .line 35
    .line 36
    const-string v3, "DSH-Widget"

    .line 37
    .line 38
    invoke-static {v2, v1, v3}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    :goto_1
    add-int/lit8 v0, v0, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    return-void
.end method
