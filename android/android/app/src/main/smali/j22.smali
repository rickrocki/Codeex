.class public final synthetic Lj22;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/facebook/react/bridge/Promise;

.field public final synthetic X:Lcom/dsh/mobile/PhotoPrepModule;

.field public final synthetic Y:Ljava/io/File;

.field public final synthetic Z:Ljava/lang/String;

.field public final synthetic a0:D

.field public final synthetic b0:D

.field public final synthetic c0:D

.field public final synthetic d0:D

.field public final synthetic e0:I


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;DDDDI)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lj22;->W:Lcom/facebook/react/bridge/Promise;

    .line 5
    .line 6
    iput-object p2, p0, Lj22;->X:Lcom/dsh/mobile/PhotoPrepModule;

    .line 7
    .line 8
    iput-object p3, p0, Lj22;->Y:Ljava/io/File;

    .line 9
    .line 10
    iput-object p4, p0, Lj22;->Z:Ljava/lang/String;

    .line 11
    .line 12
    iput-wide p5, p0, Lj22;->a0:D

    .line 13
    .line 14
    iput-wide p7, p0, Lj22;->b0:D

    .line 15
    .line 16
    iput-wide p9, p0, Lj22;->c0:D

    .line 17
    .line 18
    iput-wide p11, p0, Lj22;->d0:D

    .line 19
    .line 20
    iput p13, p0, Lj22;->e0:I

    .line 21
    .line 22
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 13

    .line 1
    iget-wide v10, p0, Lj22;->d0:D

    .line 2
    .line 3
    iget v12, p0, Lj22;->e0:I

    .line 4
    .line 5
    iget-object v0, p0, Lj22;->W:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    iget-object v1, p0, Lj22;->X:Lcom/dsh/mobile/PhotoPrepModule;

    .line 8
    .line 9
    iget-object v2, p0, Lj22;->Y:Ljava/io/File;

    .line 10
    .line 11
    iget-object v3, p0, Lj22;->Z:Ljava/lang/String;

    .line 12
    .line 13
    iget-wide v4, p0, Lj22;->a0:D

    .line 14
    .line 15
    iget-wide v6, p0, Lj22;->b0:D

    .line 16
    .line 17
    iget-wide v8, p0, Lj22;->c0:D

    .line 18
    .line 19
    invoke-static/range {v0 .. v12}, Lcom/dsh/mobile/PhotoPrepModule;->a(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;DDDDI)V

    .line 20
    .line 21
    .line 22
    return-void
.end method
