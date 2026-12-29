.class public final Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "topSafeAreaInsetsChange"


# instance fields
.field private final insetBottom:F

.field private final insetLeft:F

.field private final insetRight:F

.field private final insetTop:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->Companion:Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IIFFFF)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 2
    .line 3
    .line 4
    iput p3, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetTop:F

    .line 5
    .line 6
    iput p4, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetRight:F

    .line 7
    .line 8
    iput p5, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetBottom:F

    .line 9
    .line 10
    iput p6, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetLeft:F

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public experimental_isSynchronous()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 6

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    sget-object v2, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->Companion:Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;

    .line 10
    .line 11
    iget v3, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetTop:F

    .line 12
    .line 13
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;->access$toDp(Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;F)D

    .line 14
    .line 15
    .line 16
    move-result-wide v3

    .line 17
    const-string v5, "top"

    .line 18
    .line 19
    invoke-interface {v1, v5, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 20
    .line 21
    .line 22
    iget v3, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetRight:F

    .line 23
    .line 24
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;->access$toDp(Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;F)D

    .line 25
    .line 26
    .line 27
    move-result-wide v3

    .line 28
    const-string v5, "right"

    .line 29
    .line 30
    invoke-interface {v1, v5, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 31
    .line 32
    .line 33
    iget v3, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetBottom:F

    .line 34
    .line 35
    invoke-static {v2, v3}, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;->access$toDp(Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;F)D

    .line 36
    .line 37
    .line 38
    move-result-wide v3

    .line 39
    const-string v5, "bottom"

    .line 40
    .line 41
    invoke-interface {v1, v5, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 42
    .line 43
    .line 44
    iget p0, p0, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;->insetLeft:F

    .line 45
    .line 46
    invoke-static {v2, p0}, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;->access$toDp(Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent$Companion;F)D

    .line 47
    .line 48
    .line 49
    move-result-wide v2

    .line 50
    const-string p0, "left"

    .line 51
    .line 52
    invoke-interface {v1, p0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 53
    .line 54
    .line 55
    const-string p0, "insets"

    .line 56
    .line 57
    invoke-interface {v0, p0, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 58
    .line 59
    .line 60
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "topSafeAreaInsetsChange"

    .line 2
    .line 3
    return-object p0
.end method
