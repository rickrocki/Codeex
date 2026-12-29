.class public final Lvd3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:I

.field public final synthetic X:Lwd3;


# direct methods
.method public constructor <init>(Lwd3;I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lvd3;->X:Lwd3;

    .line 5
    .line 6
    iput p2, p0, Lvd3;->W:I

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 1

    .line 1
    iget-object v0, p0, Lvd3;->X:Lwd3;

    .line 2
    .line 3
    iget p0, p0, Lvd3;->W:I

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Lwd3;->h(I)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
