.class public Lcom/google/android/gms/auth/UserRecoverableAuthException;
.super Ljr;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final Y:Landroid/content/Intent;

.field public final Z:I


# direct methods
.method public constructor <init>(Ljava/lang/String;Landroid/content/Intent;I)V
    .locals 1

    .line 1
    const/4 v0, 0x4

    .line 2
    invoke-direct {p0, p1, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 3
    .line 4
    .line 5
    iput-object p2, p0, Lcom/google/android/gms/auth/UserRecoverableAuthException;->Y:Landroid/content/Intent;

    .line 6
    .line 7
    if-nez p3, :cond_0

    .line 8
    .line 9
    const-string p1, "null reference"

    .line 10
    .line 11
    invoke-static {p1}, Lkk;->n(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    iput p3, p0, Lcom/google/android/gms/auth/UserRecoverableAuthException;->Z:I

    .line 15
    .line 16
    return-void
.end method
