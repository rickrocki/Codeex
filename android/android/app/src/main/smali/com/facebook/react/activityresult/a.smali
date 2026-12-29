.class public final synthetic Lcom/facebook/react/activityresult/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;

.field public final synthetic X:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/activityresult/a;->W:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/facebook/react/activityresult/a;->X:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/activityresult/a;->W:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/facebook/react/activityresult/a;->X:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;

    .line 4
    .line 5
    invoke-static {v0, p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->e(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)Ln13;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
