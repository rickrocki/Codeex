.class public final synthetic Lg32;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/events/Event$EventAnimationDriverMatchSpec;


# instance fields
.field public final synthetic a:Lcom/facebook/react/uimanager/events/PointerEvent;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/uimanager/events/PointerEvent;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lg32;->a:Lcom/facebook/react/uimanager/events/PointerEvent;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final match(ILjava/lang/String;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lg32;->a:Lcom/facebook/react/uimanager/events/PointerEvent;

    .line 2
    .line 3
    invoke-static {p0, p1, p2}, Lcom/facebook/react/uimanager/events/PointerEvent;->a(Lcom/facebook/react/uimanager/events/PointerEvent;ILjava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method
