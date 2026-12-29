.class public final Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/th3rdwave/safeareacontext/InsetsChangeEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/th3rdwave/safeareacontext/InsetsChangeEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "topInsetsChange"


# instance fields
.field private final mFrame:Lcom/th3rdwave/safeareacontext/Rect;

.field private final mHorizontalCornerAdaptedInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

.field private final mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

.field private final mVerticalCornerAdaptedInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->Companion:Lcom/th3rdwave/safeareacontext/InsetsChangeEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILcom/th3rdwave/safeareacontext/EdgeInsets;Lcom/th3rdwave/safeareacontext/EdgeInsets;Lcom/th3rdwave/safeareacontext/EdgeInsets;Lcom/th3rdwave/safeareacontext/Rect;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 14
    .line 15
    .line 16
    iput-object p3, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 17
    .line 18
    iput-object p4, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mVerticalCornerAdaptedInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 19
    .line 20
    iput-object p5, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mHorizontalCornerAdaptedInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 21
    .line 22
    iput-object p6, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mFrame:Lcom/th3rdwave/safeareacontext/Rect;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 6
    .line 7
    invoke-static {v1}, Lcom/th3rdwave/safeareacontext/SerializationUtilsKt;->edgeInsetsToJsMap(Lcom/th3rdwave/safeareacontext/EdgeInsets;)Lcom/facebook/react/bridge/WritableMap;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const-string v2, "insets"

    .line 12
    .line 13
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mVerticalCornerAdaptedInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 17
    .line 18
    invoke-static {v1}, Lcom/th3rdwave/safeareacontext/SerializationUtilsKt;->edgeInsetsToJsMap(Lcom/th3rdwave/safeareacontext/EdgeInsets;)Lcom/facebook/react/bridge/WritableMap;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    const-string v2, "verticalCornerAdaptedInsets"

    .line 23
    .line 24
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 25
    .line 26
    .line 27
    iget-object v1, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mHorizontalCornerAdaptedInsets:Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 28
    .line 29
    invoke-static {v1}, Lcom/th3rdwave/safeareacontext/SerializationUtilsKt;->edgeInsetsToJsMap(Lcom/th3rdwave/safeareacontext/EdgeInsets;)Lcom/facebook/react/bridge/WritableMap;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    const-string v2, "horizontalCornerAdaptedInsets"

    .line 34
    .line 35
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/InsetsChangeEvent;->mFrame:Lcom/th3rdwave/safeareacontext/Rect;

    .line 39
    .line 40
    invoke-static {p0}, Lcom/th3rdwave/safeareacontext/SerializationUtilsKt;->rectToJsMap(Lcom/th3rdwave/safeareacontext/Rect;)Lcom/facebook/react/bridge/WritableMap;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    const-string v1, "frame"

    .line 45
    .line 46
    invoke-interface {v0, v1, p0}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 47
    .line 48
    .line 49
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "topInsetsChange"

    .line 2
    .line 3
    return-object p0
.end method
