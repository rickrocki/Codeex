.class public final Lie3;
.super Lqe3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic W:Landroid/content/Intent;

.field public final synthetic X:Landroid/app/Activity;

.field public final synthetic Y:S


# direct methods
.method public constructor <init>(Landroid/content/Intent;Landroid/app/Activity;I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lie3;->W:Landroid/content/Intent;

    .line 5
    .line 6
    iput-object p2, p0, Lie3;->X:Landroid/app/Activity;

    .line 7
    .line 8
    iput-short p3, p0, Lie3;->Y:S

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 2

    .line 1
    iget-object v0, p0, Lie3;->W:Landroid/content/Intent;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lie3;->X:Landroid/app/Activity;

    .line 6
    .line 7
    iget-short p0, p0, Lie3;->Y:S

    .line 8
    .line 9
    invoke-virtual {v1, v0, p0}, Landroid/app/Activity;->startActivityForResult(Landroid/content/Intent;I)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method
