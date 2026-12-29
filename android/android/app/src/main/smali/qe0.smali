.class public final synthetic Lqe0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lre0;

.field public final synthetic X:B

.field public final synthetic Y:Ljava/io/Serializable;


# direct methods
.method public synthetic constructor <init>(Lre0;ILjava/io/Serializable;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lqe0;->W:Lre0;

    .line 5
    .line 6
    iput-byte p2, p0, Lqe0;->X:B

    .line 7
    .line 8
    iput-object p3, p0, Lqe0;->Y:Ljava/io/Serializable;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-object v0, p0, Lqe0;->Y:Ljava/io/Serializable;

    .line 2
    .line 3
    iget-object v1, p0, Lqe0;->W:Lre0;

    .line 4
    .line 5
    iget-object v1, v1, Lre0;->b:Lr62;

    .line 6
    .line 7
    iget-byte p0, p0, Lqe0;->X:B

    .line 8
    .line 9
    invoke-interface {v1, p0, v0}, Lr62;->k(ILjava/io/Serializable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
