.class public final Lcom/facebook/react/uimanager/events/KeyDownEvent;
.super Lcom/facebook/react/uimanager/events/KeyEvent;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/events/KeyDownEvent$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/events/KeyDownEvent$Companion;

.field private static final EVENT_NAME:Ljava/lang/String; = "topKeyDown"


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/events/KeyDownEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/events/KeyDownEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/events/KeyDownEvent;->Companion:Lcom/facebook/react/uimanager/events/KeyDownEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILandroid/view/KeyEvent;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/events/KeyEvent;-><init>(IILandroid/view/KeyEvent;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "topKeyDown"

    .line 2
    .line 3
    return-object p0
.end method
