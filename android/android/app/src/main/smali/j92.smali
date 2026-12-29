.class public final synthetic Lj92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroidx/activity/result/ActivityResultCallback;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lj92;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lj92;->X:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final c(Ljava/lang/Object;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lj92;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lj92;->X:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;

    .line 4
    .line 5
    check-cast p1, Ljava/lang/RuntimeException;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->a(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->f(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    .line 19
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
