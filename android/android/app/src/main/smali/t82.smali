.class public final synthetic Lt82;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcz1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/reactnativegooglesignin/RNGoogleSigninModule;

.field public final synthetic Y:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lt82;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lt82;->X:Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 4
    .line 5
    iput-object p2, p0, Lt82;->Y:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onComplete(Ljv2;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lt82;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lt82;->Y:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object p0, p0, Lt82;->X:Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1, p1}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->d(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lcom/facebook/react/bridge/Promise;Ljv2;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1, p1}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->b(Lcom/reactnativegooglesignin/RNGoogleSigninModule;Lcom/facebook/react/bridge/Promise;Ljv2;)V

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
