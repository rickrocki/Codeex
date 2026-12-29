.class public final Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/ShadowNodeRegistry;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x11
    name = "SingleThreadAsserter"
.end annotation


# instance fields
.field final synthetic this$0:Lcom/facebook/react/uimanager/ShadowNodeRegistry;

.field private thread:Ljava/lang/Thread;


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/ShadowNodeRegistry;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->this$0:Lcom/facebook/react/uimanager/ShadowNodeRegistry;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final assertNow()V
    .locals 2

    .line 1
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->thread:Ljava/lang/Thread;

    .line 6
    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    iput-object v0, p0, Lcom/facebook/react/uimanager/ShadowNodeRegistry$SingleThreadAsserter;->thread:Ljava/lang/Thread;

    .line 10
    .line 11
    move-object v1, v0

    .line 12
    :cond_0
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    invoke-static {p0}, Ldv3;->a(Z)V

    .line 17
    .line 18
    .line 19
    return-void
.end method
