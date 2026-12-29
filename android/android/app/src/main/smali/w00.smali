.class public final synthetic Lw00;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/CipherModule;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/String;

.field public final synthetic a0:Ljava/lang/String;

.field public final synthetic b0:Z

.field public final synthetic c0:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/CipherModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lw00;->W:Lcom/dsh/mobile/CipherModule;

    .line 5
    .line 6
    iput-object p2, p0, Lw00;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lw00;->Y:Ljava/lang/String;

    .line 9
    .line 10
    iput-object p4, p0, Lw00;->Z:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p5, p0, Lw00;->a0:Ljava/lang/String;

    .line 13
    .line 14
    iput-boolean p6, p0, Lw00;->b0:Z

    .line 15
    .line 16
    iput-object p7, p0, Lw00;->c0:Lcom/facebook/react/bridge/Promise;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 7

    .line 1
    iget-boolean v5, p0, Lw00;->b0:Z

    .line 2
    .line 3
    iget-object v6, p0, Lw00;->c0:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v0, p0, Lw00;->W:Lcom/dsh/mobile/CipherModule;

    .line 6
    .line 7
    iget-object v1, p0, Lw00;->X:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v2, p0, Lw00;->Y:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v3, p0, Lw00;->Z:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v4, p0, Lw00;->a0:Ljava/lang/String;

    .line 14
    .line 15
    invoke-static/range {v0 .. v6}, Lcom/dsh/mobile/CipherModule;->c(Lcom/dsh/mobile/CipherModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method
